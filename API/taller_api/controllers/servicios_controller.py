from fastapi import APIRouter, HTTPException
from config.database import get_db_connection
from models.servicios_model import ServicioCreate, ServicioResponse
from typing import List

router = APIRouter(prefix="/api/servicios", tags=["Servicios"])

# Endpoint para listar todos los servicios activos
@router.get("/", response_model=List[ServicioResponse])
def listar_servicios():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("EXEC sp_servicios_obtener")
        rows = cursor.fetchall()

        servicios = []
        for row in rows:
            servicios.append({
                "id": row.id,
                "categoria_id": row.categoria_id,
                "nombre": row.nombre,
                "descripcion": row.descripcion,
                "precio_base": float(row.precio_base),
                "imagen_url": row.imagen_url,
                "activo": bool(row.activo),
               "precio_oferta": float(row.precio_oferta) if row.precio_oferta is not None else None,
                "categoria_nombre": getattr(row, "categoria_nombre", None)
            })
        conn.close()
        return servicios
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")

# Endpoint para registrar un nuevo servicio
@router.post("/", response_model=dict)
def crear_servicio(servicio: ServicioCreate):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "EXEC sp_servicios_crear @categoria_id=?, @nombre=?, @descripcion=?, @precio_base=?, @imagen_url=?",
            (servicio.categoria_id, servicio.nombre, servicio.descripcion, servicio.precio_base, servicio.imagen_url)
        )
        conn.commit()
        conn.close()
        return {"mensaje": "Servicio registrado correctamente"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")