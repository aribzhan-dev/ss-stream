from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models import Offering, Product
from app.schemas.catalog import Catalog
from app.schemas.offering import PublicOffering
from app.schemas.product import PlanOut, PublicPlan, PublicProduct


def _public_plans(product: Product) -> list[PublicPlan]:
    return [
        PublicPlan.model_validate(PlanOut.model_validate(plan).model_dump())
        for plan in product.plans
        if plan.is_active and plan.is_visible
    ]


async def get_catalog(session: AsyncSession) -> Catalog:
    products = await session.scalars(
        select(Product)
        .options(selectinload(Product.plans))
        .where(Product.is_active.is_(True))
        .order_by(Product.sort_order, Product.id)
    )
    offerings = await session.scalars(
        select(Offering)
        .options(selectinload(Offering.prices))
        .where(Offering.is_active.is_(True))
        .order_by(Offering.sort_order, Offering.id)
    )
    return Catalog(
        products=[
            PublicProduct.model_validate(
                {
                    "id": product.id,
                    "slug": product.slug,
                    "name": product.name,
                    "description": product.description,
                    "plans": _public_plans(product),
                }
            )
            for product in products
        ],
        offerings=[PublicOffering.model_validate(offering) for offering in offerings],
    )
