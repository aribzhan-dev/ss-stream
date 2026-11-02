from fastapi import APIRouter

from app.api.deps import SessionDep
from app.schemas.catalog import Catalog
from app.services import catalog

router = APIRouter(prefix="/catalog", tags=["public"])


@router.get("", response_model=Catalog)
async def get_catalog(session: SessionDep) -> Catalog:
    return await catalog.get_catalog(session)
