import os
from pathlib import Path
from typing import List
from pydantic_settings import BaseSettings


def _csv(value: str) -> List[str]:
    """Parse a comma-separated env var into a clean list. '*' stays as ['*']."""
    if not value:
        return ["*"]
    parts = [p.strip() for p in value.split(",") if p.strip()]
    return parts or ["*"]


# Resolve the project root from this file so the .env lookup is the same
# no matter which directory you launch uvicorn from. We look two parents up
# (backend/app/utils/config.py -> backend/app/utils -> backend/app -> backend -> root).
_THIS_DIR = Path(__file__).resolve().parent
_PROJECT_ROOT_ENV = _THIS_DIR.parents[2] / ".env"
_BACKEND_ENV = _THIS_DIR.parents[1] / ".env"


class Settings(BaseSettings):
    # App Settings
    APP_NAME: str = "The Morning After - Doug Backend"
    ENVIRONMENT: str = "development"

    # Server
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    CORS_ORIGINS: str = os.getenv("CORS_ORIGINS", "*")

    # LLM Configuration
    LLM_PROVIDER: str = os.getenv("LLM_PROVIDER", "gemini")
    LLM_MODEL: str = os.getenv("LLM_MODEL", "gemini/gemini-flash-latest")
    LLM_API_KEY: str = os.getenv("LLM_API_KEY", "")

    # Embeddings
    EMBEDDING_PROVIDER: str = os.getenv("EMBEDDING_PROVIDER", "gemini")
    EMBEDDING_MODEL: str = os.getenv("EMBEDDING_MODEL", "gemini/gemini-embedding-001")
    EMBEDDING_API_KEY: str = os.getenv("EMBEDDING_API_KEY", "")

    # Cognee (works with Cognee Cloud when COGNEE_API_KEY is set, otherwise
    # the local Cognee Python SDK is used — same API surface).
    COGNEE_BASE_URL: str = os.getenv("COGNEE_BASE_URL", "").rstrip("/")
    COGNEE_API_KEY: str = os.getenv("COGNEE_API_KEY", "")
    COGNEE_DATASET: str = os.getenv("COGNEE_DATASET", "doug_memory")

    @property
    def cognee_uses_cloud(self) -> bool:
        """True when Cognee Cloud creds are configured."""
        return bool(self.COGNEE_API_KEY and self.COGNEE_BASE_URL)

    @property
    def cors_origin_list(self) -> List[str]:
        return _csv(self.CORS_ORIGINS)

    class Config:
        # Prefer the project-root .env (so the user only configures ONE file
        # regardless of where they launch the server from). Fall back to
        # backend/.env if the root one isn't there.
        env_file = str(_PROJECT_ROOT_ENV if _PROJECT_ROOT_ENV.exists() else _BACKEND_ENV)
        env_file_encoding = "utf-8"
        extra = "ignore"


settings = Settings()
