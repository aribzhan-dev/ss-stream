from pydantic import Field

from app.models.enums import PriceUnit
from app.schemas.common import LocalizedText, Price, RequiredLocalizedText, Schema, SortOrder


class OfferingPriceIn(Schema):
    label: RequiredLocalizedText
    price: Price | None = None
    is_starting_price: bool = False
    unit: PriceUnit = PriceUnit.ONE_TIME


class OfferingPriceOut(OfferingPriceIn):
    id: int


class OfferingIn(Schema):
    title: RequiredLocalizedText
    description: LocalizedText = LocalizedText()
    sort_order: SortOrder = 0
    is_active: bool = True
    prices: list[OfferingPriceIn] = Field(default_factory=list, max_length=30)


class OfferingOut(OfferingIn):
    id: int
    prices: list[OfferingPriceOut]


class PublicOffering(Schema):
    id: int
    title: LocalizedText
    description: LocalizedText
    prices: list[OfferingPriceOut]
