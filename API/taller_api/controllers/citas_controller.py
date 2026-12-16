from fastapi import APIRouter, HTTPException,BackgroundTasks
from config.database import get_db_connection
from models.citas_model import CitaCreate, CitaEstadoUpdate
from helpers.email_helper import enviar_correo_gmail

router = APIRouter(prefix="/api/citas", tags=["Solicitudes de Cita"])

# Endpoint para que un cliente solicite una cita desde la web
@router.post("/", response_model=dict)
def solicitar_cita(cita: CitaCreate, background_tasks: BackgroundTasks):
    conn = None
    try:
        nombre = cita.nombre_cliente.strip()
        telefono = cita.telefono.strip()
        mensaje = cita.mensaje.strip()

        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "EXEC sp_citas_crear @nombre_cliente=?, @telefono=?, @mensaje=?, @placa=?, @vehiculo_info=?",
            (
                nombre,
                telefono,
                mensaje,
                cita.placa.strip() if cita.placa else None,
                cita.vehiculo_info.strip() if cita.vehiculo_info else None,
            ),
        )
        conn.commit()

        # Envía el correo en segundo plano usando el helper
        background_tasks.add_task(enviar_correo_gmail, nombre, telefono, mensaje)

        return {"mensaje": "Solicitud de cita enviada exitosamente"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")
    finally:
        if conn:
            conn.close()

# Endpoint para listar las citas recibidas
@router.get("/")
def listar_citas():
    conn = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("EXEC sp_solicitudes_cita_listar")
        rows = cursor.fetchall()

        citas = []
        for row in rows:
            citas.append({
                "id": row.id,
                "nombre_cliente": row.nombre_cliente,
                "telefono": row.telefono,
                "mensaje": row.mensaje,
                "placa": row.placa,
                "vehiculo_info": row.vehiculo_info,
                "estado": row.estado,
                "created_at": str(row.created_at) if getattr(row, "created_at", None) else None,
            })
        return citas
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error en el servidor: {str(e)}")
    finally:
        if conn:
            conn.close()