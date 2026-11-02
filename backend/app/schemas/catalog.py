from app.schemas.common import Schema
from app.schemas.offering import PublicOffering
from app.schemas.product import PublicProduct


class Catalog(Schema):
    products: list[PublicProduct]
    offerings: list[PublicOffering]
