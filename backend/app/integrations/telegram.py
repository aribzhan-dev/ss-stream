import logging
from html import escape

import httpx

from app.core.config import get_settings

logger = logging.getLogger(__name__)

TELEGRAM_API_URL = "https://api.telegram.org/bot{token}/sendMessage"
REQUEST_TIMEOUT_SECONDS = 10


async def send_message(text: str) -> bool:
    settings = get_settings()
    if not settings.is_telegram_enabled:
        logger.warning("Telegram is not configured, message skipped")
        return False

    url = TELEGRAM_API_URL.format(token=settings.telegram_bot_token)
    payload = {
        "chat_id": settings.telegram_chat_id,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": True,
    }
    try:
        async with httpx.AsyncClient(timeout=REQUEST_TIMEOUT_SECONDS) as client:
            response = await client.post(url, json=payload)
            response.raise_for_status()
    except httpx.HTTPError:
        logger.exception("Failed to send Telegram message")
        return False
    return True


def format_lead_message(
    *,
    lead_id: int,
    name: str,
    phone: str,
    company: str | None,
    plan_name: str | None,
    message: str | None,
    language: str,
) -> str:
    rows = [
        f"🆕 <b>Новая заявка #{lead_id}</b>",
        "",
        f"👤 <b>Имя:</b> {escape(name)}",
        f"📞 <b>Телефон:</b> {escape(phone)}",
    ]
    if company:
        rows.append(f"🏢 <b>Компания:</b> {escape(company)}")
    if plan_name:
        rows.append(f"💼 <b>Тариф:</b> {escape(plan_name)}")
    if message:
        rows.append(f"💬 <b>Сообщение:</b> {escape(message)}")
    rows.append(f"🌐 <b>Язык:</b> {language.upper()}")
    return "\n".join(rows)
