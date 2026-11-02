from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import ConflictError, NotFoundError
from app.models.base import Base


async def get_or_404[M: Base](session: AsyncSession, model: type[M], entity_id: int) -> M:
    instance = await session.get(model, entity_id)
    if instance is None:
        raise NotFoundError(model.__name__)
    return instance


async def commit_or_conflict(session: AsyncSession, message: str) -> None:
    try:
        await session.commit()
    except IntegrityError as error:
        await session.rollback()
        raise ConflictError(message) from error


def assign(instance: Base, values: dict) -> None:
    for field, value in values.items():
        setattr(instance, field, value)
