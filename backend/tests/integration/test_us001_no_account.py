"""Integration tests for US-001: Open the app with no account or login."""

from app import create_app

client = create_app().test_client()


def test_tc006_root_request_serves_the_app_directly_no_auth_challenge() -> None:
    """GET / returns the app's page content without requiring any credentials."""
    response = client.get("/", headers={})

    assert response.status_code < 400
    assert response.status_code not in (401, 403)

    location = response.headers.get("Location", "")
    assert "login" not in location.lower()
    assert "register" not in location.lower()
    assert "sign-in" not in location.lower()
    assert "signin" not in location.lower()

    body = response.get_data(as_text=True)
    assert body


def test_tc008_served_page_markup_contains_no_account_or_sign_in_elements() -> None:
    """The page served by GET / never includes account, sign-in, or profile markup."""
    response = client.get("/", headers={})

    assert response.status_code < 400

    body = response.get_data(as_text=True).lower()

    assert "sign in" not in body
    assert "sign-in" not in body
    assert "signin" not in body
    assert "log in" not in body
    assert "login" not in body
    assert "register" not in body
    assert "password" not in body
    assert "logout" not in body
    assert "log out" not in body
    assert "profile" not in body
    assert "account" not in body
