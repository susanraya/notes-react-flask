"""Integration tests for US-003: Use the app completely free of charge."""

from app import create_app

client = create_app().test_client()


def test_tc009_health_check_has_no_payment_or_billing_gate() -> None:
    """GET /api/health returns a plain 200 with no payment-required or billing error."""
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.status_code != 402

    location = response.headers.get("Location", "")
    assert "payment" not in location.lower()
    assert "billing" not in location.lower()
    assert "upgrade" not in location.lower()
    assert "checkout" not in location.lower()

    body = response.get_data(as_text=True).lower()
    assert "payment" not in body
    assert "billing" not in body
    assert "upgrade" not in body
    assert "checkout" not in body
    assert "subscription" not in body


def test_tc010_app_entry_point_loads_with_no_redirect_to_payment_page() -> None:
    """GET / serves the app's page directly with no redirect to a payment, billing, or checkout page."""
    response = client.get("/", headers={})

    assert response.status_code == 200

    location = response.headers.get("Location", "")
    assert "payment" not in location.lower()
    assert "billing" not in location.lower()
    assert "upgrade" not in location.lower()
    assert "checkout" not in location.lower()

    body = response.get_data(as_text=True).lower()
    assert "payment" not in body
    assert "billing" not in body
    assert "upgrade" not in body
    assert "checkout" not in body
    assert "subscription" not in body
