"""Aggregates all v1 endpoint routers. New feature modules register here."""
from fastapi import APIRouter

from app.api.v1.endpoints import health

api_router = APIRouter()
api_router.include_router(health.router, tags=["Health"])