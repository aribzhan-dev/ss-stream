from app.integrations import telegram


async def test_catalog_returns_seeded_products_and_offerings(client):
    response = await client.get("/api/v1/catalog")

    assert response.status_code == 200
    body = response.json()
    assert [product["slug"] for product in body["products"]] == ["accounting", "omnichannel"]
    assert len(body["products"][1]["plans"]) == 3
    assert len(body["offerings"]) == 2


async def test_catalog_hides_invisible_plans(admin_client):
    plans = (await admin_client.get("/api/v1/admin/plans")).json()
    hidden = {**plans[0], "is_visible": False}
    await admin_client.put(f"/api/v1/admin/plans/{hidden['id']}", json=hidden)

    catalog = (await admin_client.get("/api/v1/catalog")).json()

    codes = [plan["code"] for product in catalog["products"] for plan in product["plans"]]
    assert hidden["code"] not in codes


async def test_create_lead_stores_plan_snapshot_and_notifies(client, monkeypatch):
    sent: list[str] = []

    async def fake_send(text: str) -> bool:
        sent.append(text)
        return True

    monkeypatch.setattr(telegram, "send_message", fake_send)
    plan_id = (await client.get("/api/v1/catalog")).json()["products"][1]["plans"][0]["id"]

    response = await client.post(
        "/api/v1/leads",
        json={"name": "Айгерим", "phone": "+7 701 000 00 00", "plan_id": plan_id, "language": "kk"},
    )

    assert response.status_code == 201
    assert len(sent) == 1
    assert "Омниканальная CRM — Старт" in sent[0]


async def test_create_lead_rejects_invalid_phone(client):
    response = await client.post("/api/v1/leads", json={"name": "Test", "phone": "abc"})

    assert response.status_code == 422


async def test_honeypot_lead_is_silently_dropped(admin_client):
    response = await admin_client.post(
        "/api/v1/leads", json={"name": "Bot", "phone": "+77010000000", "website": "spam.example"}
    )

    assert response.status_code == 201
    assert (await admin_client.get("/api/v1/admin/leads")).json()["total"] == 0


def test_lead_message_escapes_html():
    text = telegram.format_lead_message(
        lead_id=1, name="<b>x</b>", phone="1", company=None, plan_name=None, message=None, language="ru"
    )

    assert "&lt;b&gt;x&lt;/b&gt;" in text
