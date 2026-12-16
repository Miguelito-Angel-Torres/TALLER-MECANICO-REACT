from pydantic import BaseModel
from typing import Optional

class MecanicoBase(BaseModel):
    nombre: str
    especialidad: Optional[str] = None
    experiencia_anios: Optional[int] = None
    foto_url: Optional[str] = None
    descripcion: Optional[str] = None

class MecanicoCreate(MecanicoBase):
    pass

class MecanicoResponse(MecanicoBase):
    id: int
    activo: bool