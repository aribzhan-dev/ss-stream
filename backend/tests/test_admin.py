import pytest

LOCALIZED = {"kk": "Тест", "ru": "Тест"}


async def test_admin_routes_require_token(client):
    response = await client.get("/api/v1/admin/plans")

    assert response.status_code == 401


async def test_login_with_wrong_password_fails(client):
    response = await client.post("/api/v1/auth/login", json={"username": "admin", "password": "wrong-pass"})

    assert response.status_code == 401


async def test_plan_crud_with_discount(admin_client):
    product = (await admin_client.get("/api/v1/admin/products")).json()[0]
    payload = {
        "product_id": product["id"],
        "code": "new_plan",
        "name": LOCALIZED,
        "price": 10_000,
        "discount_percent": 20,
        "features": [LOCALIZED],
    }

    created = await admin_client.post("/api/v1/admin/plans", json=payload)
    assert created.status_code == 201
    assert created.json()["final_price"] == 8_000

    duplicate = await admin_client.post("/api/v1/admin/plans", json=payload)
    assert duplicate.status_code == 409

    plan_id = created.json()["id"]
    updated = await admin_client.put(f"/api/v1/admin/plans/{plan_id}", json={**payload, "price": None})
    assert updated.json()["final_price"] is None

    deleted = await admin_client.delete(f"/api/v1/admin/plans/{plan_id}")
    assert deleted.status_code == 204


@pytest.mark.parametrize("discount", [-1, 91])
async def test_plan_rejects_out_of_range_discount(admin_client, discount):
    product = (await admin_client.get("/api/v1/admin/products")).json()[0]
    response = await admin_client.post(
        "/api/v1/admin/plans",
        json={"product_id": product["id"], "code": "x_plan", "name": LOCALIZED, "discount_percent": discount},
    )

    assert response.status_code == 422


async def test_plan_for_missing_product_returns_404(admin_client):
    response = await admin_client.post(
        "/api/v1/admin/plans", json={"product_id": 999, "code": "x_plan", "name": LOCALIZED}
    )

    assert response.status_code == 404


async def test_product_crud(admin_client):
    created = await admin_client.post("/api/v1/admin/products", json={"slug": "crm", "name": LOCALIZED})
    assert created.status_code == 201

    product_id = created.json()["id"]
    updated = await admin_client.put(
        f"/api/v1/admin/products/{product_id}", json={"slug": "crm-2", "name": LOCALIZED}
    )
    assert updated.json()["slug"] == "crm-2"

    assert (await admin_client.delete(f"/api/v1/admin/products/{product_id}")).status_code == 204


async def test_offering_update_replaces_prices(admin_client):
    offering = (await admin_client.get("/api/v1/admin/offerings")).json()[0]
    payload = {
        "title": LOCALIZED,
        "prices": [{"label": LOCALIZED, "price": 5_000, "unit": "hour", "is_starting_price": True}],
    }

    response = await admin_client.put(f"/api/v1/admin/offerings/{offering['id']}", json=payload)

    assert response.status_code == 200
    assert [price["price"] for price in response.json()["prices"]] == [5_000]


async def test_lead_listing_filtering_and_status_update(admin_client):
    for name in ("Арман", "Дана"):
        await admin_client.post("/api/v1/leads", json={"name": name, "phone": "+77010000000"})

    page = (await admin_client.get("/api/v1/admin/leads", params={"search": "Дан"})).json()
    assert page["total"] == 1

    lead_id = page["items"][0]["id"]
    patched = await admin_client.patch(f"/api/v1/admin/leads/{lead_id}", json={"status": "done"})
    assert patched.json()["status"] == "done"

    new_leads = (await admin_client.get("/api/v1/admin/leads", params={"status": "new"})).json()
    assert new_leads["total"] == 1

    stats = (await admin_client.get("/api/v1/admin/stats")).json()
    assert stats["leads_total"] == 2
    assert stats["leads_new"] == 1
