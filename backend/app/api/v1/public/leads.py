from fastapi import APIRouter, BackgroundTasks, Request, status

from app.api.deps import SessionDep
from app.core.config import get_settings
from app.core.database import SessionFactory
from app.core.rate_limit import limiter
from app.schemas.lead import LeadAccepted, LeadCreate
from app.services import leads

router = APIRouter(prefix="/leads", tags=["public"])

HONEYPOT_LEAD_ID = 0


async def _notify(lead_id: int) -> None:
    async with SessionFactory() as session:
        await leads.notify_about_lead(session, lead_id)


@router.post("", response_model=LeadAccepted, status_code=status.HTTP_201_CREATED)
@limiter.limit(lambda: get_settings().leads_rate_limit)
async def create_lead(
    request: Request,
    payload: LeadCreate,
    session: SessionDep,
    background_tasks: BackgroundTasks,
) -> LeadAccepted:
    if payload.website:
        return LeadAccepted(id=HONEYPOT_LEAD_ID)
    lead = await leads.create_lead(session, payload)
    background_tasks.add_task(_notify, lead.id)
    return LeadAccepted(id=lead.id)
