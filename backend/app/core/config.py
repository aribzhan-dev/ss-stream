from functools import lru_cache
from typing import Annotated, Literal

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

INSECURE_JWT_SECRET = "change-me-to-a-long-random-string-32-chars-min"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_env: Literal["development", "production", "test"] = "development"
    database_url: str
    cors_origins: Annotated[list[str], NoDecode] = Field(default_factory=list)

    jwt_secret: str = Field(min_length=32)
    jwt_algorithm: str = "HS256"
    jwt_expires_minutes: int = 720

    telegram_bot_token: str = ""
    telegram_chat_id: str = ""

    leads_rate_limit: str = "5/minute"

    @field_validator("cors_origins", mode="before")
    @classmethod
    def split_origins(cls, value: str | list[str]) -> list[str]:
        if isinstance(value, str):
            return [origin.strip() for origin in value.split(",") if origin.strip()]
        return value

    @field_validator("jwt_secret")
    @classmethod
    def reject_default_secret_in_production(cls, value: str, info) -> str:
        if info.data.get("app_env") == "production" and value == INSECURE_JWT_SECRET:
            raise ValueError("JWT_SECRET must be changed in production")
        return value

    @property
    def is_telegram_enabled(self) -> bool:
        return bool(self.telegram_bot_token and self.telegram_chat_id)


@lru_cache
def get_settings() -> Settings:
    return Settings()
