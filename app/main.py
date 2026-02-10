import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import patents
from app.models import HealthResponse

# Determinar si estamos en producción o desarrollo
IS_PRODUCTION = bool(os.getenv("RENDER", False))

app = FastAPI(
    title="Patent Risk Analysis API",
    description="""
## API de Análisis de Riesgo de Patentes 🔍

Esta API permite:
- **Buscar patentes** en la base de datos de Lens.org
- **Analizar el riesgo** de conflicto de tu invención con patentes existentes usando Inteligencia Artificial
- **Obtener resúmenes** de patentes similares generados por IA

### Niveles de riesgo:
| Nivel | Descripción |
|-------|-------------|
| 🔴 **Alto** | La invención es muy similar a una patente existente |
| 🟡 **Medio** | Hay similitudes parciales, posibles conflictos |
| 🟢 **Bajo** | Mínima similitud con patentes existentes |
    """,
    version="1.0.0",
    contact={
        "name": "Patent API",
    },
)

# CORS - configuración diferente para producción
if IS_PRODUCTION:
    # En producción, permitir solo el frontend desplegado
    frontend_url = os.getenv("FRONTEND_URL", "")
    origins = [frontend_url] if frontend_url else ["*"]  # Permitir todo si no se define FRONTEND_URL
else:
    # En desarrollo, permitir localhost
    origins = [
        "http://localhost:5174",  # Puerto predeterminado de Vite
        "http://localhost:5173",  # Otro puerto común de Vite
        "http://localhost:3000",  # Puerto común de React
        "http://localhost:8000",  # Permitir localhost:8000 para pruebas directas
    ]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(patents.router)


@app.get(
    "/health",
    response_model=HealthResponse,
    tags=["Sistema"],
    summary="Health check",
)
async def health_check():
    """Verifica que el servicio esté funcionando correctamente."""
    return HealthResponse()
