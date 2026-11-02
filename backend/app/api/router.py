from fastapi import APIRouter, Depends

from app.api.deps import get_current_admin
from app.api.v1.admin import auth, leads, offerings, products, settings
from app.api.v1.public import catalog
from app.api.v1.public import leads as public_leads

admin_router = APIRouter(prefix="/admin", dependencies=[Depends(get_current_admin)])
admin_router.include_router(products.router)
admin_router.include_router(offerings.router)
admin_router.include_router(leads.router)
admin_router.include_router(settings.router)

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(catalog.router)
api_router.include_router(public_leads.router)
api_router.include_router(auth.router)
api_router.include_router(admin_router)
