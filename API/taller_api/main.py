from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Importar la variable 'router' renombrándola para cada controlador
from controllers.servicios_controller import router as servicios_router
from controllers.citas_controller import router as citas_router
from controllers.mecanicos_controller import router as mecanicos_router
from controllers.galeria_controller import router as galeria_router
from controllers.testimonios_controller import router as testimonio_router # Asegúrate que coincida el nombre de tu archivo
from controllers.repuestos_controller import router as repuesto_router


app = FastAPI(
    title="API Taller Mecánico",
    description="Backend para gestión del taller",
    version="1.0.0"
)

# Configuración de CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registrar los controladores
app.include_router(servicios_router)
app.include_router(citas_router)
app.include_router(mecanicos_router)
app.include_router(galeria_router)
app.include_router(testimonio_router)
app.include_router(repuesto_router)

@app.get("/")
def inicio():
    return {"mensaje": "API del Taller Mecánico funcionando correctamente"}