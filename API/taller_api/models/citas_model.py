from pydantic import BaseModel, Field
from typing import Optional

# Modelo para recibir la solicitud de cita desde el formulario web
class CitaCreate(BaseModel):
    nombre_cliente: str = Field(..., min_length=2, max_length=100)
    telefono: str = Field(..., min_length=6, max_length=20)
    mensaje: str = Field(..., min_length=3)
    placa: Optional[str] = Field(default=None, max_length=15)
    vehiculo_info: Optional[str] = Field(default=None, max_length=100)

# Modelo para que el administrador/mecánico cambie el estado de la cita
class CitaEstadoUpdate(BaseModel):
    estado: str  # 'pendiente', 'contactado', 'confirmado', 'cancelado', 'finalizado'   