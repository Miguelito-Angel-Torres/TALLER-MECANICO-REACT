from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class TestimonioBase(BaseModel):
    nombre_cliente:  Optional[str] = None
    vehiculo: Optional[str] = None
    calificacion: Optional[int] = Field(default=5, ge=1, le=5)
    comentario: Optional[str] = None

class TestimonioCreate(TestimonioBase):
    pass

class TestimonioResponse(TestimonioBase):
    id: int
    esta_publicado:int
    create_at: Optional[datetime] = None    