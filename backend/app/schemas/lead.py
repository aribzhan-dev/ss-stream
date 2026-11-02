from datetime import datetime
from typing import Annotated

from pydantic import Field, StringConstraints

from app.models.enums import Language, LeadStatus
from app.schemas.common import Schema

Phone = Annotated[str, StringConstraints(pattern=r"^\+?[0-9\s()-]{7,20}$")]


class LeadCreate(Schema):
    name: str = Field(min_length=2, max_length=120)
    phone: Phone
    company: str | None = Field(default=None, max_length=160)
    message: str | None = Field(default=None, max_length=2000)
    plan_id: int | None = None
    language: Language = Language.KK
    website: str = Field(default="", max_length=200, description="Honeypot, must stay empty")


class LeadAccepted(Schema):
    id: int


class LeadOut(Schema):
    id: int
    name: str
    phone: str
    company: str | None
    message: str | None
    plan_id: int | None
    plan_name: str | None
    language: Language
    status: LeadStatus
    is_telegram_sent: bool
    created_at: datetime


class LeadStatusUpdate(Schema):
    status: LeadStatus


class Stats(Schema):
    leads_total: int
    leads_new: int
    leads_last_7_days: int
    products: int
    plans: int
    offerings: int
