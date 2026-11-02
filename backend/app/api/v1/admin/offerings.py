from fastapi import APIRouter, status

from app.api.deps import SessionDep
from app.schemas.offering import OfferingIn, OfferingOut
from app.services import offerings

router = APIRouter(prefix="/offerings", tags=["admin: offerings"])


@router.get("", response_model=list[OfferingOut])
async def list_offerings(session: SessionDep) -> list[OfferingOut]:
    return await offerings.list_offerings(session)


@router.post("", response_model=OfferingOut, status_code=status.HTTP_201_CREATED)
async def create_offering(payload: OfferingIn, session: SessionDep) -> OfferingOut:
    return await offerings.create_offering(session, payload)


@router.put("/{offering_id}", response_model=OfferingOut)
async def update_offering(offering_id: int, payload: OfferingIn, session: SessionDep) -> OfferingOut:
    return await offerings.update_offering(session, offering_id, payload)


@router.delete("/{offering_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_offering(offering_id: int, session: SessionDep) -> None:
    await offerings.delete_offering(session, offering_id)
