import asyncio

import typer

from app.core.database import SessionFactory
from app.seed.loader import seed_catalog
from app.services.auth import upsert_admin

MIN_PASSWORD_LENGTH = 8

cli = typer.Typer(help="SS Stream management commands", no_args_is_help=True)


@cli.command("create-admin")
def create_admin(
    username: str = typer.Option(..., prompt=True),
    password: str = typer.Option(..., prompt=True, hide_input=True, confirmation_prompt=True),
) -> None:
    """Create an admin or reset an existing admin's password."""
    if len(password) < MIN_PASSWORD_LENGTH:
        raise typer.BadParameter(f"Password must be at least {MIN_PASSWORD_LENGTH} characters")

    async def run() -> None:
        async with SessionFactory() as session:
            await upsert_admin(session, username, password)

    asyncio.run(run())
    typer.echo(f"Admin '{username}' is ready")


@cli.command("seed")
def seed() -> None:
    """Fill an empty database with the initial catalog."""

    async def run() -> bool:
        async with SessionFactory() as session:
            return await seed_catalog(session)

    is_seeded = asyncio.run(run())
    typer.echo("Catalog seeded" if is_seeded else "Catalog already exists, nothing to do")


if __name__ == "__main__":
    cli()
