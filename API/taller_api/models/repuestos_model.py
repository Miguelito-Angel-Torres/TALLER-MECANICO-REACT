from pydantic import BaseModel
from typing import Optional

class RepuestoBase(BaseModel):
    id_categoria: int
    nombre: str
    marca_repuesto: Optional[str] = None
    compatibilidad: Optional[str] = None
    codigo_referencia: Optional[str] = None
    descripcion: Optional[str] = None
    imagen_url: Optional[str] = None
    en_stock: Optional[bool] = True
    precio_referencial: Optional[float] = None

class RepuestoCreate(RepuestoBase):
    pass

class RepuestoResponse(RepuestoBase):
    id_repuesto: int
    categoria_nombre: Optional[str] = None
    estado: bool