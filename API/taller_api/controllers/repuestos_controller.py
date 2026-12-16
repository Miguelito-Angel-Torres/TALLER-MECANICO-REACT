from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from config.database import get_db_connection
from models.repuestos_model import RepuestoCreate, RepuestoResponse

router = APIRouter(prefix="/api/repuestos", tags=["Repuestos"])


@router.get("/", response_model=List[RepuestoResponse])
def obtener_repuestos(
    id: Optional[int] = Query(None, description="ID del repuesto a filtrar (opcional)")
):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        # Ejecutamos el SP pasando el parámetro ID (o None si no se envía)
        cursor.execute("EXEC sp_repuestos_obtener @id=?", (id,))
        rows = cursor.fetchall()

        repuestos = []
        for row in rows:
            precio = getattr(row, "precio_referencial", None)
            repuestos.append({
                "id_repuesto": getattr(row, "id_repuesto", None),
                "id_categoria": getattr(row, "id_categoria", None),
                "categoria_nombre": getattr(row, "categoria_nombre", None),
                "nombre": getattr(row, "nombre", None),
                "marca_repuesto": getattr(row, "marca_repuesto", None),
                "compatibilidad": getattr(row, "compatibilidad", None),
                "codigo_referencia": getattr(row, "codigo_referencia", None),
                "descripcion": getattr(row, "descripcion", None),
                "imagen_url": getattr(row, "imagen_url", None),
                "en_stock": bool(getattr(row, "en_stock", True)),
                "precio_referencial": float(precio) if precio is not None else None,
                "estado": bool(getattr(row, "estado", True)),
            })

        conn.close()
        return repuestos
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")


@router.post("/", response_model=dict, status_code=201)
def crear_repuesto(repuesto: RepuestoCreate):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        # Ejecutamos el SP enviando los parámetros definidos
        sql_query = """
            EXEC sp_repuestos_crear 
                @id_categoria=?, 
                @nombre=?, 
                @marca_repuesto=?, 
                @compatibilidad=?, 
                @codigo_referencia=?, 
                @descripcion=?, 
                @imagen_url=?, 
                @en_stock=?, 
                @precio_referencial=?
        """

        cursor.execute(sql_query, (
            repuesto.id_categoria,
            repuesto.nombre,
            repuesto.marca_repuesto,
            repuesto.compatibilidad,
            repuesto.codigo_referencia,
            repuesto.descripcion,
            repuesto.imagen_url,
            1 if repuesto.en_stock else 0,
            repuesto.precio_referencial,
        ))

        # Capturamos el ID retornado por SELECT SCOPE_IDENTITY() AS id
        nuevo_id = int(cursor.fetchone()[0])

        conn.commit()
        conn.close()

        return {
            "mensaje": "Repuesto registrado exitosamente",
            "id": nuevo_id,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al registrar repuesto: {str(e)}")