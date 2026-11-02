from typing import Annotated

from fastapi import APIRouter, Query, status

from app.api.deps import SessionDep
from app.models.enums import LeadStatus
from app.schemas.common import Page
from app.schemas.lead import LeadOut, LeadStatusUpdate, Stats
from app.services import leads

router = APIRouter(tags=["admin: leads"])

MAX_PAGE_SIZE = 100


@router.get("/leads", response_model=Page[LeadOut])
async def list_leads(
    session: SessionDep,
    page: Annotated[int, Query(ge=1)] = 1,
    size: Annotated[int, Query(ge=1, le=MAX_PAGE_SIZE)] = 20,
    status_filter: Annotated[LeadStatus | None, Query(alias="status")] = None,
    search: Annotated[str | None, Query(max_length=100)] = None,
) -> Page[LeadOut]:
    return await leads.list_leads(session, page=page, size=size, status=status_filter, search=search)


@router.patch("/leads/{lead_id}", response_model=LeadOut)
async def update_lead(lead_id: int, payload: LeadStatusUpdate, session: SessionDep) -> LeadOut:
    return await leads.update_lead_status(session, lead_id, payload.status)


@router.delete("/leads/{lead_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_lead(lead_id: int, session: SessionDep) -> None:
    await leads.delete_lead(session, lead_id)


@router.get("/stats", response_model=Stats)
async def get_stats(session: SessionDep) -> Stats:
    return await leads.get_stats(session)
