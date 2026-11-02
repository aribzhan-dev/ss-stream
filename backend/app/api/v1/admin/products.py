from fastapi import APIRouter, status

from app.api.deps import SessionDep
from app.schemas.product import PlanIn, PlanOut, ProductIn, ProductOut
from app.services import products

router = APIRouter(tags=["admin: products"])


@router.get("/products", response_model=list[ProductOut])
async def list_products(session: SessionDep) -> list[ProductOut]:
    return await products.list_products(session)


@router.post("/products", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
async def create_product(payload: ProductIn, session: SessionDep) -> ProductOut:
    return await products.create_product(session, payload)


@router.put("/products/{product_id}", response_model=ProductOut)
async def update_product(product_id: int, payload: ProductIn, session: SessionDep) -> ProductOut:
    return await products.update_product(session, product_id, payload)


@router.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(product_id: int, session: SessionDep) -> None:
    await products.delete_product(session, product_id)


@router.get("/plans", response_model=list[PlanOut])
async def list_plans(session: SessionDep, product_id: int | None = None) -> list[PlanOut]:
    return await products.list_plans(session, product_id)


@router.post("/plans", response_model=PlanOut, status_code=status.HTTP_201_CREATED)
async def create_plan(payload: PlanIn, session: SessionDep) -> PlanOut:
    return await products.create_plan(session, payload)


@router.put("/plans/{plan_id}", response_model=PlanOut)
async def update_plan(plan_id: int, payload: PlanIn, session: SessionDep) -> PlanOut:
    return await products.update_plan(session, plan_id, payload)


@router.delete("/plans/{plan_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_plan(plan_id: int, session: SessionDep) -> None:
    await products.delete_plan(session, plan_id)
