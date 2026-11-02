from datetime import datetime

from pydantic import Field, computed_field

from app.models.enums import BillingPeriod
from app.schemas.common import (
    LocalizedText,
    Price,
    RequiredLocalizedText,
    Schema,
    Slug,
    SortOrder,
)

MAX_DISCOUNT_PERCENT = 90


class ProductIn(Schema):
    slug: Slug
    name: RequiredLocalizedText
    description: LocalizedText = LocalizedText()
    sort_order: SortOrder = 0
    is_active: bool = True


class ProductOut(ProductIn):
    id: int
    plans_count: int = 0
    created_at: datetime


class PlanIn(Schema):
    product_id: int
    code: Slug
    name: RequiredLocalizedText
    subtitle: LocalizedText = LocalizedText()
    note: LocalizedText = LocalizedText()
    features: list[RequiredLocalizedText] = Field(default_factory=list, max_length=30)
    price: Price | None = None
    billing_period: BillingPeriod = BillingPeriod.MONTH
    discount_percent: int = Field(default=0, ge=0, le=MAX_DISCOUNT_PERCENT)
    sort_order: SortOrder = 0
    is_active: bool = True
    is_visible: bool = True
    is_popular: bool = False


class PlanOut(PlanIn):
    id: int
    leads_count: int = 0

    @computed_field
    @property
    def final_price(self) -> int | None:
        if self.price is None:
            return None
        return round(self.price * (100 - self.discount_percent) / 100)


class PublicPlan(Schema):
    id: int
    code: str
    name: LocalizedText
    subtitle: LocalizedText
    note: LocalizedText
    features: list[LocalizedText]
    price: int | None
    final_price: int | None
    discount_percent: int
    billing_period: BillingPeriod
    is_popular: bool


class PublicProduct(Schema):
    id: int
    slug: str
    name: LocalizedText
    description: LocalizedText
    plans: list[PublicPlan]
