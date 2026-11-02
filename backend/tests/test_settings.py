from app.services.settings import DEFAULT_SETTINGS


async def test_settings_require_admin(client):
    response = await client.get("/api/v1/admin/settings")

    assert response.status_code == 401


async def test_settings_return_defaults_when_not_saved(admin_client):
    response = await admin_client.get("/api/v1/admin/settings")

    assert response.status_code == 200
    assert response.json() == DEFAULT_SETTINGS.model_dump()


async def test_settings_update_persists(admin_client):
    payload = {"whatsapp_template": {"kk": "Сәлем, {name}!", "ru": "Привет, {name}!"}}

    saved = await admin_client.put("/api/v1/admin/settings", json=payload)
    loaded = await admin_client.get("/api/v1/admin/settings")

    assert saved.status_code == 200
    assert loaded.json() == payload


async def test_settings_reject_empty_template(admin_client):
    payload = {"whatsapp_template": {"kk": "", "ru": "Привет"}}

    response = await admin_client.put("/api/v1/admin/settings", json=payload)

    assert response.status_code == 422
