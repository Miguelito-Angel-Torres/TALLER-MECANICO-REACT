from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from config.database import get_db_connection
from models.mecanicos_model import MecanicoCreate, MecanicoResponse

router = APIRouter(prefix="/api/mecanicos", tags=["Mecánicos"])

@router.get("/", response_model=List[MecanicoResponse])
def obtener_mecanicos(id: Optional[int] = Query(None, description="ID del mecánico a filtrar (opcional)")):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Ejecutamos el SP pasando el parámetro ID (o None si no se envía)
        cursor.execute("EXEC sp_mecanicos_obtener @id=?", (id,))
        rows = cursor.fetchall()
        
        mecanicos = []
        for row in rows:
            mecanicos.append({
                "id": getattr(row, "id", None),
                "nombre": getattr(row, "nombre", None),
                "especialidad": getattr(row, "especialidad", None),
                "experiencia_anios": getattr(row, "experiencia_anios", None),
                "foto_url": getattr(row, "foto_url", None),
                "descripcion": getattr(row, "descripcion", None),
                "activo": bool(getattr(row, "activo", True))
            })
            
        conn.close()
        return mecanicos
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")

@router.post("/", response_model=dict, status_code=201)
def crear_mecanico(mecanico: MecanicoCreate):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Ejecutamos el SP enviando los 5 parámetros definidos
        sql_query = """
            EXEC sp_mecanicos_crear 
                @nombre=?, 
                @especialidad=?, 
                @experiencia_anios=?, 
                @foto_url=?, 
                @descripcion=?
        """
        
        cursor.execute(sql_query, (
            mecanico.nombre,
            mecanico.especialidad,
            mecanico.experiencia_anios,
            mecanico.foto_url,
            mecanico.descripcion
        ))
        
        # Capturamos el ID retornado por SELECT SCOPE_IDENTITY() AS id
        nuevo_id = cursor.fetchone()[0]
        
        conn.commit()
        conn.close()
        
        return {
            "mensaje": "Mecánico registrado exitosamente",
            "id": nuevo_id
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al registrar mecánico: {str(e)}")