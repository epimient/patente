from pydantic import BaseModel, Field
from enum import Enum
from typing import Optional


class RiskLevel(str, Enum):
    """Niveles de riesgo de patente."""
    ALTO = "alto"
    MEDIO = "medio"
    BAJO = "bajo"


# ─── Request Models ────────────────────────────────────────────────

class PatentAnalysisRequest(BaseModel):
    """Solicitud de análisis de riesgo de patente."""
    description: str = Field(
        ...,
        min_length=10,
        max_length=5000,
        description="Descripción de la invención o idea a analizar",
        json_schema_extra={"example": "Un dispositivo portátil que utiliza sensores biométricos para monitorear la salud cardíaca en tiempo real mediante inteligencia artificial"}
    )
    num_results: int = Field(
        default=5,
        ge=1,
        le=10,
        description="Número de patentes similares a retornar (máx. 10)"
    )


class PatentSearchRequest(BaseModel):
    """Solicitud de búsqueda simple de patentes."""
    query: str = Field(
        ...,
        min_length=3,
        max_length=500,
        description="Término de búsqueda de patentes"
    )
    size: int = Field(
        default=10,
        ge=1,
        le=50,
        description="Número de resultados"
    )


# ─── Response Models ───────────────────────────────────────────────

class PatentSummary(BaseModel):
    """Resumen de una patente encontrada."""
    lens_id: str = Field(..., description="Identificador único de Lens.org")
    title: str = Field(..., description="Título de la patente")
    abstract: Optional[str] = Field(None, description="Resumen/abstract de la patente")
    applicant: Optional[str] = Field(None, description="Solicitante de la patente")
    publication_date: Optional[str] = Field(None, description="Fecha de publicación")
    jurisdiction: Optional[str] = Field(None, description="Jurisdicción (país)")
    publication_type: Optional[str] = Field(None, description="Tipo de publicación")
    doc_number: Optional[str] = Field(None, description="Número de documento")
    ai_summary: Optional[str] = Field(None, description="Resumen generado por IA de la relevancia")


class RiskAnalysis(BaseModel):
    """Resultado del análisis de riesgo por IA."""
    risk_level: RiskLevel = Field(..., description="Nivel de riesgo: alto, medio o bajo")
    explanation: str = Field(..., description="Explicación detallada del nivel de riesgo")


class PatentAnalysisResponse(BaseModel):
    """Respuesta completa del análisis de patentes."""
    query: str = Field(..., description="Descripción de la invención analizada")
    risk_analysis: RiskAnalysis = Field(..., description="Análisis de riesgo de la IA")
    similar_patents: list[PatentSummary] = Field(..., description="Patentes similares encontradas")
    total_patents_found: int = Field(..., description="Total de patentes encontradas en Lens.org")


class PatentSearchResponse(BaseModel):
    """Respuesta de búsqueda simple de patentes."""
    query: str = Field(..., description="Término de búsqueda utilizado")
    total: int = Field(..., description="Total de resultados encontrados")
    results: list[PatentSummary] = Field(..., description="Lista de patentes encontradas")


class HealthResponse(BaseModel):
    """Respuesta del health check."""
    status: str = "ok"
    service: str = "Patent Risk Analysis API"
    version: str = "1.0.0"


class ErrorResponse(BaseModel):
    """Modelo de respuesta de error."""
    detail: str
    status_code: int
