from fastapi import APIRouter

from app.api.deps import SessionDep
from app.schemas.settings import Settings
from app.services import settings

router = APIRouter(prefix="/settings", tags=["admin: settings"])


@router.get("", response_model=Settings)
async def get_settings(session: SessionDep) -> Settings:
    return await settings.get_settings(session)


@router.put("", response_model=Settings)
async def update_settings(payload: Settings, session: SessionDep) -> Settings:
    return await settings.update_settings(session, payload)
