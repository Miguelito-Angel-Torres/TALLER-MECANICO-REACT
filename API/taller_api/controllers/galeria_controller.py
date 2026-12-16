from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from config.database import get_db_connection
from models.galeria_model import GaleriaCreate, GaleriaResponse

router = APIRouter(prefix="/api/galeria", tags=["Galería"])

@router.get("/", response_model=List[GaleriaResponse])
def obtener_galeria(id: Optional[int] = Query(None, description="ID opcional del trabajo en galería")):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("EXEC sp_galeria_obtener @id=?", (id,))
        rows = cursor.fetchall()
        
        galeria = []
        for row in rows:
            galeria.append({
                "id": row.id,
                "servicio_id": row.servicio_id,
                "servicio_nombre": getattr(row, "servicio_nombre", None),
                "categoria_nombre": getattr(row, "categoria_nombre", None),
                "titulo": row.titulo,
                "descripcion": row.descripcion,
                "imagen_antes_url": row.imagen_antes_url,
                "imagen_despues_url": row.imagen_despues_url,
                "created_at": row.created_at
            })
            
        conn.close()
        return galeria
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")

@router.post("/", response_model=dict, status_code=201)
def crear_trabajo_galeria(trabajo: GaleriaCreate):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        sql_query = """
            EXEC sp_galeria_crear 
                @servicio_id=?, 
                @titulo=?, 
                @descripcion=?, 
                @imagen_antes_url=?, 
                @imagen_despues_url=?
        """
        
        cursor.execute(sql_query, (
            trabajo.servicio_id,
            trabajo.titulo,
            trabajo.descripcion,
            trabajo.imagen_antes_url,
            trabajo.imagen_despues_url
        ))
        
        nuevo_id = cursor.fetchone()[0]
        conn.commit()
        conn.close()
        
        return {
            "mensaje": "Trabajo de galería registrado exitosamente",
            "id": nuevo_id
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al registrar trabajo en galería: {str(e)}")