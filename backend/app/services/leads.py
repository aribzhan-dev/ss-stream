from datetime import UTC, datetime, timedelta

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.integrations import telegram
from app.models import Lead, Offering, Plan, Product
from app.models.enums import LeadStatus
from app.schemas.common import Page
from app.schemas.lead import LeadCreate, LeadOut, Stats
from app.services._db import get_or_404

STATS_WINDOW_DAYS = 7


async def _resolve_plan_name(session: AsyncSession, plan_id: int | None) -> tuple[int | None, str | None]:
    if plan_id is None:
        return None, None
    plan = await session.get(Plan, plan_id)
    if plan is None:
        return None, None
    product = await session.get(Product, plan.product_id)
    product_name = product.name.get("ru", "") if product else ""
    return plan.id, f"{product_name} — {plan.name.get('ru', plan.code)}".strip(" —")


async def create_lead(session: AsyncSession, data: LeadCreate) -> Lead:
    plan_id, plan_name = await _resolve_plan_name(session, data.plan_id)
    lead = Lead(
        **data.model_dump(mode="json", exclude={"website", "plan_id"}),
        plan_id=plan_id,
        plan_name=plan_name,
        status=LeadStatus.NEW,
    )
    session.add(lead)
    await session.commit()
    return lead


async def notify_about_lead(session: AsyncSession, lead_id: int) -> None:
    lead = await session.get(Lead, lead_id)
    if lead is None:
        return
    text = telegram.format_lead_message(
        lead_id=lead.id,
        name=lead.name,
        phone=lead.phone,
        company=lead.company,
        plan_name=lead.plan_name,
        message=lead.message,
        language=lead.language,
    )
    if await telegram.send_message(text):
        lead.is_telegram_sent = True
        await session.commit()


async def list_leads(
    session: AsyncSession,
    *,
    page: int,
    size: int,
    status: LeadStatus | None = None,
    search: str | None = None,
) -> Page[LeadOut]:
    query = select(Lead)
    if status:
        query = query.where(Lead.status == status)
    if search:
        pattern = f"%{search}%"
        query = query.where(
            or_(Lead.name.ilike(pattern), Lead.phone.ilike(pattern), Lead.company.ilike(pattern))
        )

    total = await session.scalar(select(func.count()).select_from(query.subquery()))
    rows = await session.scalars(
        query.order_by(Lead.created_at.desc(), Lead.id.desc()).offset((page - 1) * size).limit(size)
    )
    items = [LeadOut.model_validate(row) for row in rows]
    return Page[LeadOut](items=items, total=total or 0, page=page, size=size)


async def update_lead_status(session: AsyncSession, lead_id: int, status: LeadStatus) -> LeadOut:
    lead = await get_or_404(session, Lead, lead_id)
    lead.status = status
    await session.commit()
    await session.refresh(lead)
    return LeadOut.model_validate(lead)


async def delete_lead(session: AsyncSession, lead_id: int) -> None:
    lead = await get_or_404(session, Lead, lead_id)
    await session.delete(lead)
    await session.commit()


async def get_stats(session: AsyncSession) -> Stats:
    since = datetime.now(UTC) - timedelta(days=STATS_WINDOW_DAYS)

    async def count(model, *conditions) -> int:
        return await session.scalar(select(func.count()).select_from(model).where(*conditions)) or 0

    return Stats(
        leads_total=await count(Lead),
        leads_new=await count(Lead, Lead.status == LeadStatus.NEW),
        leads_last_7_days=await count(Lead, Lead.created_at >= since),
        products=await count(Product),
        plans=await count(Plan),
        offerings=await count(Offering),
    )
