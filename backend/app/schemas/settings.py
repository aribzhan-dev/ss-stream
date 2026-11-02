from pydantic import Field

from app.schemas.common import Schema

MAX_TEMPLATE_LENGTH = 1000


class MessageTemplate(Schema):
    kk: str = Field(min_length=1, max_length=MAX_TEMPLATE_LENGTH)
    ru: str = Field(min_length=1, max_length=MAX_TEMPLATE_LENGTH)


class Settings(Schema):
    whatsapp_template: MessageTemplate
