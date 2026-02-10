from fastapi import APIRouter, HTTPException
from app.models import (
    PatentAnalysisRequest,
    PatentAnalysisResponse,
    PatentSearchResponse,
    PatentSummary,
    RiskAnalysis,
    RiskLevel,
    HealthResponse,
)
from app.services import lens_service, ai_service

router = APIRouter(prefix="/api/v1/patents", tags=["Patentes"])


@router.post(
    "/analyze",
    response_model=PatentAnalysisResponse,
    summary="Analizar riesgo de patente",
    description="Recibe la descripción de una invención, busca patentes similares en Lens.org y usa IA para evaluar el nivel de riesgo de conflicto.",
)
async def analyze_patent_risk(request: PatentAnalysisRequest):
    """Analiza el riesgo de conflicto de una invención con patentes existentes."""
    try:
        # 1. Generar consulta optimizada en inglés con IA
        search_query = await ai_service.generate_search_query(request.description)
        print(f"SEARCH QUERY (EN): {search_query}")

        # 2. Buscar patentes similares en Lens.org
        raw_results = await lens_service.search_patents(
            query=search_query,
            size=request.num_results,
        )
        patents, total = lens_service.parse_patent_results(raw_results)

        if not patents:
            return PatentAnalysisResponse(
                query=request.description,
                risk_analysis=RiskAnalysis(
                    risk_level=RiskLevel.BAJO,
                    explanation="No se encontraron patentes similares en la base de datos de Lens.org. Esto sugiere que la invención podría ser novedosa, aunque se recomienda realizar búsquedas adicionales con otros términos.",
                ),
                similar_patents=[],
                total_patents_found=0,
            )

        # 2. Analizar riesgo con IA
        ai_result = await ai_service.analyze_patent_risk(
            description=request.description,
            patents=patents,
        )

        # 3. Enriquecer patentes con resúmenes de IA
        patent_summaries_map = {}
        for ps in ai_result.get("patent_summaries", []):
            patent_summaries_map[ps.get("lens_id", "")] = ps.get("summary", "")

        similar_patents = []
        for p in patents:
            similar_patents.append(
                PatentSummary(
                    lens_id=p["lens_id"],
                    title=p["title"],
                    abstract=p.get("abstract"),
                    applicant=p.get("applicant"),
                    publication_date=p.get("publication_date"),
                    jurisdiction=p.get("jurisdiction"),
                    publication_type=p.get("publication_type"),
                    doc_number=p.get("doc_number"),
                    ai_summary=patent_summaries_map.get(p["lens_id"], None),
                )
            )

        # 4. Construir respuesta
        risk_level_str = ai_result.get("risk_level", "medio").lower()
        try:
            risk_level = RiskLevel(risk_level_str)
        except ValueError:
            risk_level = RiskLevel.MEDIO

        return PatentAnalysisResponse(
            query=request.description,
            risk_analysis=RiskAnalysis(
                risk_level=risk_level,
                explanation=ai_result.get("explanation", "No se pudo generar una explicación."),
            ),
            similar_patents=similar_patents,
            total_patents_found=total,
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get(
    "/search",
    response_model=PatentSearchResponse,
    summary="Buscar patentes",
    description="Búsqueda simple de patentes en Lens.org sin análisis de IA.",
)
async def search_patents(q: str, size: int = 10):
    """Busca patentes en Lens.org por texto libre."""
    if len(q) < 3:
        raise HTTPException(status_code=400, detail="La consulta debe tener al menos 3 caracteres.")

    try:
        raw_results = await lens_service.search_patents(query=q, size=size)
        patents, total = lens_service.parse_patent_results(raw_results)

        results = [
            PatentSummary(
                lens_id=p["lens_id"],
                title=p["title"],
                abstract=p.get("abstract"),
                applicant=p.get("applicant"),
                publication_date=p.get("publication_date"),
                jurisdiction=p.get("jurisdiction"),
                publication_type=p.get("publication_type"),
                doc_number=p.get("doc_number"),
            )
            for p in patents
        ]

        return PatentSearchResponse(query=q, total=total, results=results)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
