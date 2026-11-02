from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.exceptions import NotFoundError
from app.models import Lead, Plan, Product
from app.schemas.product import PlanIn, PlanOut, ProductIn, ProductOut
from app.services._db import assign, commit_or_conflict, get_or_404

SLUG_TAKEN = "Product with this slug already exists"
CODE_TAKEN = "Plan with this code already exists"


def _product_out(product: Product) -> ProductOut:
    return ProductOut.model_validate(product).model_copy(update={"plans_count": len(product.plans)})


async def list_products(session: AsyncSession) -> list[ProductOut]:
    query = select(Product).options(selectinload(Product.plans)).order_by(Product.sort_order, Product.id)
    products = await session.scalars(query)
    return [_product_out(product) for product in products]


async def create_product(session: AsyncSession, data: ProductIn) -> ProductOut:
    product = Product(**data.model_dump(), plans=[])
    session.add(product)
    await commit_or_conflict(session, SLUG_TAKEN)
    return _product_out(product)


async def update_product(session: AsyncSession, product_id: int, data: ProductIn) -> ProductOut:
    product = await get_or_404(session, Product, product_id)
    assign(product, data.model_dump())
    await commit_or_conflict(session, SLUG_TAKEN)
    await session.refresh(product, ["plans"])
    return _product_out(product)


async def delete_product(session: AsyncSession, product_id: int) -> None:
    product = await get_or_404(session, Product, product_id)
    await session.delete(product)
    await session.commit()


async def _leads_count_by_plan(session: AsyncSession) -> dict[int, int]:
    query = select(Lead.plan_id, func.count()).where(Lead.plan_id.is_not(None)).group_by(Lead.plan_id)
    return {plan_id: count for plan_id, count in await session.execute(query)}


def _plan_out(plan: Plan, leads_count: int = 0) -> PlanOut:
    return PlanOut.model_validate(plan).model_copy(update={"leads_count": leads_count})


async def list_plans(session: AsyncSession, product_id: int | None = None) -> list[PlanOut]:
    query = select(Plan).order_by(Plan.product_id, Plan.sort_order, Plan.id)
    if product_id is not None:
        query = query.where(Plan.product_id == product_id)
    plans = await session.scalars(query)
    counts = await _leads_count_by_plan(session)
    return [_plan_out(plan, counts.get(plan.id, 0)) for plan in plans]


async def _ensure_product_exists(session: AsyncSession, product_id: int) -> None:
    if await session.get(Product, product_id) is None:
        raise NotFoundError("Product")


async def create_plan(session: AsyncSession, data: PlanIn) -> PlanOut:
    await _ensure_product_exists(session, data.product_id)
    plan = Plan(**data.model_dump(mode="json"))
    session.add(plan)
    await commit_or_conflict(session, CODE_TAKEN)
    return _plan_out(plan)


async def update_plan(session: AsyncSession, plan_id: int, data: PlanIn) -> PlanOut:
    plan = await get_or_404(session, Plan, plan_id)
    await _ensure_product_exists(session, data.product_id)
    assign(plan, data.model_dump(mode="json"))
    await commit_or_conflict(session, CODE_TAKEN)
    counts = await _leads_count_by_plan(session)
    return _plan_out(plan, counts.get(plan.id, 0))


async def delete_plan(session: AsyncSession, plan_id: int) -> None:
    plan = await get_or_404(session, Plan, plan_id)
    await session.delete(plan)
    await session.commit()
