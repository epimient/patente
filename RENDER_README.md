# Patent Risk Analysis API - Despliegue en Render

Este es un API REST para el análisis de riesgo de infracción de patentes utilizando Inteligencia Artificial (Llama 3 vía Groq) y búsqueda de patentes en tiempo real (Lens.org).

## Despliegue en Render

Este proyecto está configurado para desplegarse fácilmente en Render.

### Variables de Entorno Requeridas

Antes de desplegar, asegúrate de configurar las siguientes variables de entorno en Render:

- `LENS_API_TOKEN`: Tu token de API de Lens.org
- `GROQ_API_KEY`: Tu clave de API de Groq
- `FRONTEND_URL`: La URL de tu frontend desplegado (opcional, para restringir CORS)

### Configuración del Servicio Web

- **Runtime**: Python
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `uvicorn app.main:app --host=0.0.0.0 --port=${PORT:-10000}`
- **Environment**: Python 3.10+

### Archivos Importantes

- `Procfile`: Define cómo se inicia la aplicación
- `requirements.txt`: Lista de dependencias
- `app/main.py`: Punto de entrada de la aplicación con manejo especial para producción

### Notas sobre CORS

La aplicación detecta automáticamente si se está ejecutando en Render (mediante la variable de entorno RENDER) y ajusta la configuración de CORS en consecuencia:
- En producción: Solo permite solicitudes desde FRONTEND_URL (si se define)
- En desarrollo: Permite solicitudes desde localhost en diferentes puertos comunes

## Uso

Una vez desplegado, la API estará disponible en la URL proporcionada por Render.

Endpoints disponibles:
- `POST /api/v1/patents/analyze` - Analizar riesgo de patente
- `GET /api/v1/patents/search` - Buscar patentes
- `GET /health` - Health check

Documentación interactiva disponible en `/docs` y `/redoc`.