from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Offering, OfferingPrice, Plan, Product
from app.models.enums import BillingPeriod
from app.seed.data import OFFERINGS, PRODUCTS


def _build_plan(data: dict, index: int) -> Plan:
    defaults = {"billing_period": BillingPeriod.MONTH, "subtitle": {}, "note": {}}
    return Plan(**{**defaults, **data, "sort_order": index})


def _build_product(data: dict) -> Product:
    plans = [_build_plan(plan, index) for index, plan in enumerate(data["plans"])]
    return Product(**{key: value for key, value in data.items() if key != "plans"}, plans=plans)


def _build_offering(data: dict) -> Offering:
    prices = [OfferingPrice(sort_order=index, **price) for index, price in enumerate(data["prices"])]
    return Offering(**{key: value for key, value in data.items() if key != "prices"}, prices=prices)


async def seed_catalog(session: AsyncSession) -> bool:
    if await session.scalar(select(func.count()).select_from(Product)):
        return False
    session.add_all([_build_product(product) for product in PRODUCTS])
    session.add_all([_build_offering(offering) for offering in OFFERINGS])
    await session.commit()
    return True
