"""Health check endpoint — used by Docker healthchecks and uptime monitors."""
from fastapi import APIRouter, status
from pydantic import BaseModel

from app.core.config import settings
from app.db.mongodb import mongodb

router = APIRouter()


class HealthResponse(BaseModel):
    status: str
    environment: str
    version: str
    mongo_connected: bool


@router.get(
    "/health",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Service health check",
)
async def health_check() -> HealthResponse:
    return HealthResponse(
        status="ok",
        environment=settings.ENVIRONMENT,
        version=settings.VERSION,
        mongo_connected=mongodb.client is not None,
    )