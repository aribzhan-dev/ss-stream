from fastapi import APIRouter, HTTPException, Request, status

from app.api.deps import CurrentAdmin, SessionDep
from app.core.rate_limit import limiter
from app.schemas.auth import AdminOut, LoginIn, TokenOut
from app.services import auth

router = APIRouter(prefix="/auth", tags=["auth"])

LOGIN_RATE_LIMIT = "10/minute"


@router.post("/login", response_model=TokenOut)
@limiter.limit(LOGIN_RATE_LIMIT)
async def login(request: Request, payload: LoginIn, session: SessionDep) -> TokenOut:
    token = await auth.authenticate(session, payload.username, payload.password)
    if token is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid username or password")
    return TokenOut(access_token=token)


@router.get("/me", response_model=AdminOut)
async def me(admin: CurrentAdmin) -> AdminOut:
    return AdminOut.model_validate(admin)
