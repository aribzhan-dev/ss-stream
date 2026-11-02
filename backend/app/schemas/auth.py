from pydantic import Field

from app.schemas.common import Schema


class LoginIn(Schema):
    username: str = Field(min_length=3, max_length=64)
    password: str = Field(min_length=8, max_length=128)


class TokenOut(Schema):
    access_token: str
    token_type: str = "bearer"


class AdminOut(Schema):
    id: int
    username: str
