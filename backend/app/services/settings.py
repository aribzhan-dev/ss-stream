from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Setting
from app.schemas.settings import Settings

SETTINGS_KEY = "admin"

DEFAULT_SETTINGS = Settings.model_validate(
    {
        "whatsapp_template": {
            "kk": (
                "Сәлеметсіз бе, {name}! Бұл SS Stream компаниясы. "
                "Сіз біздің сайтта өтінім қалдырдыңыз. Қазір толығырақ сөйлесуге ыңғайлы ма?"
            ),
            "ru": (
                "Здравствуйте, {name}! Это компания SS Stream. "
                "Вы оставили заявку на нашем сайте. Удобно ли сейчас обсудить детали?"
            ),
        }
    }
)


async def get_settings(session: AsyncSession) -> Settings:
    setting = await session.get(Setting, SETTINGS_KEY)
    if setting is None:
        return DEFAULT_SETTINGS
    return Settings.model_validate({**DEFAULT_SETTINGS.model_dump(), **setting.value})


async def update_settings(session: AsyncSession, data: Settings) -> Settings:
    setting = await session.get(Setting, SETTINGS_KEY)
    if setting is None:
        session.add(Setting(key=SETTINGS_KEY, value=data.model_dump()))
    else:
        setting.value = data.model_dump()
    await session.commit()
    return data
