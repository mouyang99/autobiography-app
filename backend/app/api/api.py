"""
API router aggregation.
"""
from fastapi import APIRouter

from app.api.endpoints import auth, stories, media, ai

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(stories.router, prefix="/stories", tags=["Stories"])
api_router.include_router(media.router, prefix="/media", tags=["Media"])
api_router.include_router(ai.router, prefix="/ai", tags=["AI"])
