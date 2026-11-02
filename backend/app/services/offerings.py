from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.exceptions import NotFoundError
from app.models import Offering, OfferingPrice
from app.schemas.offering import OfferingIn, OfferingOut
from app.services._db import assign


def _build_prices(data: OfferingIn) -> list[OfferingPrice]:
    return [
        OfferingPrice(**price.model_dump(mode="json"), sort_order=index)
        for index, price in enumerate(data.prices)
    ]


async def _get_offering(session: AsyncSession, offering_id: int) -> Offering:
    query = select(Offering).options(selectinload(Offering.prices)).where(Offering.id == offering_id)
    offering = await session.scalar(query)
    if offering is None:
        raise NotFoundError("Offering")
    return offering


async def list_offerings(session: AsyncSession) -> list[OfferingOut]:
    query = select(Offering).options(selectinload(Offering.prices)).order_by(Offering.sort_order, Offering.id)
    return [OfferingOut.model_validate(item) for item in await session.scalars(query)]


async def create_offering(session: AsyncSession, data: OfferingIn) -> OfferingOut:
    offering = Offering(**data.model_dump(mode="json", exclude={"prices"}), prices=_build_prices(data))
    session.add(offering)
    await session.commit()
    return OfferingOut.model_validate(await _get_offering(session, offering.id))


async def update_offering(session: AsyncSession, offering_id: int, data: OfferingIn) -> OfferingOut:
    offering = await _get_offering(session, offering_id)
    assign(offering, data.model_dump(mode="json", exclude={"prices"}))
    offering.prices = _build_prices(data)
    await session.commit()
    session.expire(offering)
    return OfferingOut.model_validate(await _get_offering(session, offering_id))


async def delete_offering(session: AsyncSession, offering_id: int) -> None:
    offering = await _get_offering(session, offering_id)
    await session.delete(offering)
    await session.commit()
