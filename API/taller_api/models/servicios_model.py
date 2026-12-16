from pydantic import BaseModel
from typing import Optional

# Datos base compartidos
class ServicioBase(BaseModel):
    categoria_id: Optional[int] = None
    nombre: str
    descripcion: Optional[str] = None
    precio_base: float
    imagen_url: Optional[str] = None
    precio_oferta: Optional[float] = None

# Modelo utilizado al crear un nuevo servicio (POST)
class ServicioCreate(ServicioBase):
    pass

# Modelo utilizado al actualizar un servicio existente (PUT)
class ServicioUpdate(ServicioBase):
    activo: Optional[bool] = True

# Modelo para enviar la respuesta JSON al cliente
class ServicioResponse(ServicioBase):
    id: int
    activo: bool
    categoria_nombre: Optional[str] = None