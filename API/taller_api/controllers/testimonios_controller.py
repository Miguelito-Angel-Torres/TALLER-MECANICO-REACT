from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from config.database import get_db_connection
from models.testimonios_model import TestimonioCreate,TestimonioResponse
from helpers.moderacion import evaluar_auto_publicacion

router = APIRouter(prefix="/api/testimonios", tags=["Testimonios"])

@router.get("/", response_model=List[TestimonioResponse])
def obtener_testimonios(id: Optional[int] = Query(None, description="ID opcional del testimonio a filtrar")):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("EXEC sp_testimonios_obtener @id=?", (id,))
        rows = cursor.fetchall()
        
        testimonios = []
        for row in rows:
            testimonios.append({
                "id": row.id,
                "nombre_cliente": row.nombre_cliente,
                "vehiculo": row.vehiculo,
                "calificacion": row.calificacion,
                "comentario": row.comentario,
                "esta_publicado": bool(row.esta_publicado),
                "created_at": row.created_at
            })
            
        conn.close()
        return testimonios
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")

@router.post("/", response_model=dict, status_code=201)
def crear_testimonio(testimonio: TestimonioCreate):
    comentario_final = (testimonio.comentario or "").strip()
    if not comentario_final:
        raise HTTPException(status_code=400, detail="El comentario es obligatorio")

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        nombre_final = (testimonio.nombre_cliente or "").strip() or "Cliente Anónimo"
        vehiculo_final = (testimonio.vehiculo or "").strip() or None
        esta_publicado = evaluar_auto_publicacion(testimonio.calificacion, comentario_final)

        sql_query = """
            EXEC sp_testimonios_crear
                @nombre_cliente=?,
                @vehiculo=?,
                @calificacion=?,
                @comentario=?,
                @esta_publicado=?
        """

        cursor.execute(sql_query, (
            nombre_final,
            vehiculo_final,
            testimonio.calificacion,
            comentario_final,
            esta_publicado
        ))

        nuevo_id = cursor.fetchone()[0]
        conn.commit()
        conn.close()

        return {
            "mensaje": "Testimonio registrado exitosamente",
            "esta_publicado": esta_publicado,
            "id": nuevo_id
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al registrar testimonio: {str(e)}")