from sqlalchemy import Boolean, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, JsonType, TimestampMixin


class Offering(TimestampMixin, Base):
    """An additional service (usluga) with its own price list."""

    __tablename__ = "offerings"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[dict] = mapped_column(JsonType)
    description: Mapped[dict] = mapped_column(JsonType, default=dict)
    sort_order: Mapped[int] = mapped_column(Integer, default=0)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    prices: Mapped[list["OfferingPrice"]] = relationship(
        back_populates="offering",
        cascade="all, delete-orphan",
        order_by="OfferingPrice.sort_order",
    )


class OfferingPrice(Base):
    __tablename__ = "offering_prices"

    id: Mapped[int] = mapped_column(primary_key=True)
    offering_id: Mapped[int] = mapped_column(ForeignKey("offerings.id", ondelete="CASCADE"))
    label: Mapped[dict] = mapped_column(JsonType)
    price: Mapped[int | None] = mapped_column(Integer, nullable=True)
    is_starting_price: Mapped[bool] = mapped_column(Boolean, default=False)
    unit: Mapped[str] = mapped_column(String(16))
    sort_order: Mapped[int] = mapped_column(Integer, default=0)

    offering: Mapped[Offering] = relationship(back_populates="prices")
