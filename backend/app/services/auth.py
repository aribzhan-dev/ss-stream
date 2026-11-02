from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.security import create_access_token, hash_password, verify_password
from app.models import Admin

DUMMY_HASH = hash_password("timing-attack-guard")


async def authenticate(session: AsyncSession, username: str, password: str) -> str | None:
    admin = await session.scalar(select(Admin).where(Admin.username == username))
    if admin is None:
        verify_password(password, DUMMY_HASH)
        return None
    if not verify_password(password, admin.password_hash):
        return None
    return create_access_token(str(admin.id))


async def upsert_admin(session: AsyncSession, username: str, password: str) -> Admin:
    admin = await session.scalar(select(Admin).where(Admin.username == username))
    if admin is None:
        admin = Admin(username=username, password_hash=hash_password(password))
        session.add(admin)
    else:
        admin.password_hash = hash_password(password)
    await session.commit()
    return admin
