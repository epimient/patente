# Patent Risk Analysis API 🛡️⚖️

API REST para el análisis de riesgo de infracción de patentes utilizando Inteligencia Artificial (Llama 3 vía Groq) y búsqueda de patentes en tiempo real (Lens.org).

---

## 🚀 Características

- **🔍 Búsqueda de Patentes**: Integración directa con la API de [Lens.org](https://www.lens.org/) para buscar en millones de documentos de patentes.
- **🤖 Análisis de Riesgo con IA**: Utiliza modelos de lenguaje avanzados (LLMs) para comparar una invención con patentes existentes y evaluar el riesgo de conflicto.
- **📊 Clasificación Automática**: Asigna niveles de riesgo (Alto, Medio, Bajo) con explicaciones detalladas.
- **⚡ Alto Rendimiento**: Construido sobre **FastAPI** para máxima velocidad y concurrencia.

---

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Python 3.9+
- Pip
- API Token de [Lens.org](https://www.lens.org/lens/user/api)
- API Key de [Groq](https://console.groq.com/keys)

### 1. Clonar el repositorio
```bash
git clone <url-del-repo>
cd patente
```

### 2. Crear entorno virtual
```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# Linux/Mac
source .venv/bin/activate
```

### 3. Instalar dependencias
```bash
pip install -r requirements.txt
```

### 4. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:

```ini
LENS_API_TOKEN=tu_token_de_lens_org
GROQ_API_KEY=tu_api_key_de_groq
```

---

## ▶️ Ejecución

Para iniciar el servidor de desarrollo:

```bash
python -m uvicorn app.main:app --reload --port 8000
```

La API estará disponible en `http://localhost:8000`.

- **Documentación Interactiva (Swagger UI)**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Documentación ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

---

## 📡 Endpoints de la API

### 1. Analizar Riesgo (`POST /api/v1/patents/analyze`)

Analiza una descripción de invención, busca patentes similares y evalúa el riesgo de conflicto.

**URL**: `/api/v1/patents/analyze`
**Método**: `POST`

#### Cuerpo de la Solicitud (JSON)

| Campo | Tipo | Requerido | Descripción | Restricciones |
|---|---|---|---|---|
| `description` | `string` | Sí | Descripción detallada de la invención o idea. | Min 10, Max 5000 carácteres. |
| `num_results` | `integer` | No | Número de patentes similares a analizar. | Defecto: 5, Max: 10. |

**Ejemplo de Request:**
```json
{
  "description": "Un dispositivo portátil que utiliza sensores biométricos para monitorear la salud cardíaca en tiempo real mediante inteligencia artificial y alertas predictivas.",
  "num_results": 3
}
```

#### Respuesta Exitosa (200 OK)

```json
{
  "query": "Un dispositivo portátil...",
  "risk_analysis": {
    "risk_level": "alto",
    "explanation": "La invención presenta similitudes significativas con la patente US-XXXX que describe un monitor cardíaco con IA..."
  },
  "similar_patents": [
    {
      "lens_id": "123-456-789",
      "title": "System and method for cardiac monitoring",
      "abstract": "A wearable device...",
      "applicant": "HealthTech Corp",
      "publication_date": "2023-01-15",
      "jurisdiction": "US",
      "doc_number": "US11223344",
      "ai_summary": "Esta patente es relevante porque cubre el uso de sensores biométricos..."
    }
  ],
  "total_patents_found": 1540
}
```

---

### 2. Buscar Patentes (`GET /api/v1/patents/search`)

Realiza una búsqueda simple de texto libre en la base de datos de Lens.org. No incluye análisis de IA.

**URL**: `/api/v1/patents/search`
**Método**: `GET`

#### Parámetros de Consulta (Query Params)

| Parámetro | Tipo | Requerido | Descripción |
|---|---|---|---|
| `q` | `string` | Sí | Término o frase de búsqueda. (Min 3 carácteres) |
| `size` | `integer` | No | Cantidad de resultados a retornar. (Defecto: 10, Max: 50) |

**Ejemplo de Request:**
`GET /api/v1/patents/search?q=biometric%20sensor&size=5`

#### Respuesta Exitosa (200 OK)

```json
{
  "query": "biometric sensor",
  "total": 52000,
  "results": [
    {
      "lens_id": "098-765-432",
      "title": "Biometric sensor assembly",
      "abstract": "...",
      "applicant": "Sensor Inc.",
      "publication_date": "2022-11-20"
    }
  ]
}
```

---

## ⚠️ Manejo de Errores

La API utiliza códigos de estado HTTP estándar para indicar errores.

| Código | Error | Descripción |
|---|---|---|
| **400** | Bad Request | La solicitud es inválida (ej. descripción muy corta). |
| **422** | Validation Error | Error en el formato de los datos (JSON mal formado). |
| **429** | Too Many Requests | Se excedió la cuota de la API de IA o Lens.org. |
| **500** | Internal Server Error | Error inesperado en el servidor o fallo de conexión con servicios externos. |

**Ejemplo de Respuesta de Error:**
```json
{
  "detail": "La consulta debe tener al menos 3 caracteres."
}
```

---

## 🏗️ Estructura del Proyecto

```
patente/
├── app/
│   ├── routers/       # Endpoints de la API
│   ├── services/      # Lógica de negocio e integración (Lens, Groq)
│   ├── config.py      # Configuración (Pydantic settings)
│   ├── main.py        # Punto de entrada de la aplicación
│   └── models.py      # Modelos de de datos (Schemas)
├── requirements.txt   # Dependencias
├── .env               # Variables de entorno (No subir al repo)
└── README.md          # Documentación
```

---

## 🌐 Frontend Web Application

A modern React-based frontend has been created to provide a user-friendly interface for the Patent Risk Analysis API.

### Features
- Beautiful pastel-themed UI with light/dark mode toggle
- Responsive design for desktop and mobile devices
- Real-time patent risk visualization
- Expandable patent details
- AI-generated patent summaries

### Tech Stack
- React (Vite)
- Tailwind CSS
- Lucide React Icons
- Axios for API communication

### Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Access the frontend at `http://localhost:5173`

---

*Desarrollado con FastAPI, Groq y Lens.org*
