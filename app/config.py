from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    """Configuración de la aplicación cargada desde variables de entorno."""

    LENS_API_TOKEN: str
    GROQ_API_KEY: str
    LENS_API_BASE_URL: str = "https://api.lens.org"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


@lru_cache
def get_settings() -> Settings:
    """Retorna la configuración cacheada de la aplicación."""
    return Settings()
