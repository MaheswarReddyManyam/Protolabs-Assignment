from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)

def valid_payload():
    return {
        "material": "aluminium-6061",
        "dimensions": {
            "length": 50,
            "width": 40,
            "height": 20,
        },
        "quantity": 25,
    }

def test_get_catalogue():
    response = client.get("/api/ops/catalogue/get")

    assert response.status_code == 200
    body = response.json()
    assert len(body["data"]["materials"]) == 4

def test_create_quote_success():
    response = client.post(
        "/api/ops/quotes/",
        json=valid_payload(),
    )

    assert response.status_code == 200

    body = response.json()

    assert body["code"] == 200
    assert body["err"] is None