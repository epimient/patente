import json
from openai import AsyncOpenAI
from app.config import get_settings

settings = get_settings()

client = AsyncOpenAI(
    api_key=settings.GROQ_API_KEY,
    base_url="https://api.groq.com/openai/v1",
)

MODEL = "llama-3.3-70b-versatile"

async def analyze_patent_risk(description: str, patents: list[dict]) -> dict:
    """
    Usa Groq (Llama 3) para analizar el riesgo de conflicto.
    """
    # Construir contexto de patentes
    patents_context = ""
    for i, p in enumerate(patents, 1):
        patents_context += f"""
--- Patente {i} ---
Lens ID: {p.get('lens_id', 'N/A')}
Título: {p.get('title', 'N/A')}
Abstract: {p.get('abstract', 'No disponible')}
Solicitante: {p.get('applicant', 'N/A')}
"""

    prompt = f"""Eres un experto analista de propiedad intelectual.
Tu tarea es analizar el riesgo de conflicto entre una invención y las patentes encontradas.

## Invención:
"{description}"

## Patentes Encontradas:
{patents_context}

## Instrucciones:
1. Evalúa similitudes y conflictos.
2. Asigna un nivel de riesgo (alto, medio, bajo).
3. Explica por qué.
4. Resume cada patente en 1 línea.

## FORMATO JSON ESTRICTO:
Responde SOLO con este JSON:
{{
    "risk_level": "alto|medio|bajo",
    "explanation": "...",
    "patent_summaries": [
        {{
            "lens_id": "...",
            "summary": "..."
        }}
    ]
}}"""

    try:
        response = await client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": "Eres un asistente legal experto en patentes que responde siempre en JSON válido."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
            response_format={"type": "json_object"}
        )

        response_text = response.choices[0].message.content.strip()
        result = json.loads(response_text)

    except Exception as e:
        print(f"AI SERVICE ERROR: {e}")
        # FALLBACK MOCK
        return {
            "risk_level": "alto",
            "explanation": f"Error conectando con Groq ({str(e)}). Se muestra resultado simulado.",
            "patent_summaries": [
                {
                   "lens_id": p.get("lens_id"),
                   "summary": "Resumen no disponible por error de AI."
                } for p in patents[:3]
            ],
        }

    return result


async def generate_search_query(description: str) -> str:
    """
    Usa la IA para extraer términos clave y traducirlos al inglés para mejorar la búsqueda.
    """
    prompt = f"""Convierte la siguiente descripción de una invención en una consulta de búsqueda técnica optimizada para patentes en LENS.ORG.

## Invención:
"{description}"

## Instrucciones:
1. Identifica los conceptos técnicos, componentes y procesos clave.
2. TRADUCE todo al INGLÉS (el idioma principal de las patentes).
3. Devuelve únicamente una cadena de texto con las palabras clave más relevantes, separadas por espacios.
4. No incluyas explicaciones, solo los términos de búsqueda.
5. Usa terminología técnica precisa.

## Ejemplo:
Input: "Un sistema de riego automático que usa sensores de humedad y energía solar"
Output: "automatic irrigation system moisture sensors solar power"

## RESPUESTA (Solo los términos en inglés):"""

    try:
        response = await client.chat.completions.create(
            model=MODEL,
            messages=[
                {"role": "system", "content": "Eres un experto en patentes que extrae términos técnicos en inglés para búsquedas bibliográficas."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.2,
        )

        query = response.choices[0].message.content.strip().replace('"', '')
        return query

    except Exception as e:
        print(f"AI QUERY GENERATION ERROR: {e}")
        # Fallback: devolver la descripción original si falla
        return description
