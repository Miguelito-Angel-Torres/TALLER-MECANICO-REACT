from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class GaleriaBase(BaseModel):
    servicio_id: Optional[int] = None
    titulo: str
    descripcion: Optional[str] = None
    imagen_antes_url: Optional[str] = None
    imagen_despues_url: Optional[str] = None

class GaleriaCreate(GaleriaBase):
    pass

class GaleriaResponse(GaleriaBase):
    id: int
    created_at: Optional[datetime] = None
    servicio_nombre: Optional[str] = None
    categoria_nombre: Optional[str] = None