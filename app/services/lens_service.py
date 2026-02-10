import httpx
from app.config import get_settings

settings = get_settings()

LENS_SEARCH_URL = f"{settings.LENS_API_BASE_URL}/patent/search"


async def search_patents(query: str, size: int = 5) -> dict:
    """
    Busca patentes en Lens.org usando la API de búsqueda.

    Args:
        query: Término de búsqueda (descripción de la invención).
        size: Número de resultados a retornar.

    Returns:
        Diccionario con los resultados de la búsqueda.
    """
    headers = {
        "Authorization": f"Bearer {settings.LENS_API_TOKEN}",
        "Content-Type": "application/json",
    }

    payload = {
        "query": {
            "bool": {
                "should": [
                    {"match": {"title": query}},
                    {"match": {"abstract": query}},
                    {"match": {"claim": query}},
                ]
            }
        },
        "size": size,
        # "include": [
        #     "lens_id",
        #     "title",
        #     "abstract",
        #     "applicant",
        #     "date_published",
        #     "jurisdiction",
        #     "publication_type",
        #     "doc_number"
        # ],
        "sort": [{"relevance": "desc"}],
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(LENS_SEARCH_URL, json=payload, headers=headers)

        if response.status_code == 401:
            raise Exception("Error de autenticación con Lens.org. Verifica tu API token.")
        elif response.status_code == 429:
            raise Exception("Límite de solicitudes excedido en Lens.org. Intenta más tarde.")
        elif response.status_code >= 500:
            raise Exception(f"Error interno del servidor de Lens.org (HTTP {response.status_code}).")
        elif response.status_code != 200:
            print(f"LENS ERROR RESPONSE: {response.text}")
            raise Exception(f"Error inesperado de Lens.org: HTTP {response.status_code} - {response.text}")

        return response.json()


def parse_patent_results(raw_data: dict) -> tuple[list[dict], int]:
    """
    Parsea los resultados crudos de Lens.org a un formato limpio.

    Args:
        raw_data: Respuesta JSON de la API de Lens.org.

    Returns:
        Tupla con (lista de patentes parseadas, total de resultados).
    """
    total = raw_data.get("total", 0)
    results = raw_data.get("data", [])

    patents = []
    for item in results:
        # Extract Applicant
        applicant = None
        biblio = item.get("biblio", {})
        parties = biblio.get("parties", {})
        applicants = parties.get("applicants", [])
        if applicants:
            first_applicant = applicants[0]
            extracted_name = first_applicant.get("extracted_name", {})
            applicant = extracted_name.get("value")

        # Extract Abstract
        abstract = None
        abstract_list = item.get("abstract", [])
        if abstract_list:
            # Prefer English abstract
            for abs_item in abstract_list:
                if abs_item.get("lang") == "en":
                    abstract = abs_item.get("text")
                    break
            # Fallback to first if no English found
            if not abstract and abstract_list:
                 abstract = abstract_list[0].get("text")

        # Extract Title
        title = "Sin título"
        title_list = biblio.get("invention_title", [])
        if title_list:
             # Prefer English title
            for title_item in title_list:
                if title_item.get("lang") == "en":
                    title = title_item.get("text")
                    break
            # Fallback
            if title == "Sin título" and title_list:
                title = title_list[0].get("text")

        patent = {
            "lens_id": item.get("lens_id", "N/A"),
            "title": title,
            "abstract": abstract,
            "applicant": applicant,
            "publication_date": item.get("date_published", None),
            "jurisdiction": item.get("jurisdiction", None),
            "publication_type": item.get("publication_type", None),
            "doc_number": item.get("doc_number", None),
        }
        patents.append(patent)

    return patents, total
