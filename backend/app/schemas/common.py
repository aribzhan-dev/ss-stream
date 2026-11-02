from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, StringConstraints

Slug = Annotated[str, StringConstraints(pattern=r"^[a-z0-9_-]+$", min_length=2, max_length=64)]
Price = Annotated[int, Field(ge=0, le=1_000_000_000)]
SortOrder = Annotated[int, Field(ge=0, le=10_000)]


class Schema(BaseModel):
    model_config = ConfigDict(from_attributes=True, str_strip_whitespace=True)


class LocalizedText(Schema):
    kk: str = Field(default="", max_length=2000)
    ru: str = Field(default="", max_length=2000)


class RequiredLocalizedText(LocalizedText):
    kk: str = Field(min_length=1, max_length=2000)
    ru: str = Field(min_length=1, max_length=2000)


class Page[T](Schema):
    items: list[T]
    total: int
    page: int
    size: int
