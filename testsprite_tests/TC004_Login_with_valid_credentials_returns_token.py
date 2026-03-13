import requests

def test_login_with_valid_credentials_returns_token():
    base_url = "http://localhost:8000"
    login_url = f"{base_url}/api/v1/auth/login"
    timeout = 30

    # The user to test login with. For this test, we need valid credentials.
    # Since the PRD does not specify default users, we will create a new user then login.
    # Create user endpoint: POST /api/v1/users (no auth required)
    create_user_url = f"{base_url}/api/v1/users"
    user_payload = {
        "username": "testuser_tc004",
        "password": "TestPassword123!",
        "full_name": "Test User TC004",
        "email": "testuser_tc004@example.com"
    }

    try:
        # Create user
        create_resp = requests.post(create_user_url, json=user_payload, timeout=timeout)
        assert create_resp.status_code == 201, f"User creation failed: {create_resp.text}"
        created_user = create_resp.json()
        assert created_user.get("username") == user_payload["username"]

        # Login with the created user credentials
        login_payload = {
            "username": user_payload["username"],
            "password": user_payload["password"]
        }
        login_resp = requests.post(login_url, json=login_payload, timeout=timeout)
        assert login_resp.status_code == 200, f"Login failed: {login_resp.text}"
        login_json = login_resp.json()
        assert "access_token" in login_json and isinstance(login_json["access_token"], str) and login_json["access_token"]
        assert login_json.get("token_type") == "bearer"

    finally:
        # Cleanup: Delete created user (requires auth)
        # Need to login to get token first for delete
        try:
            login_resp_for_del = requests.post(login_url, json={
                "username": user_payload["username"],
                "password": user_payload["password"]
            }, timeout=timeout)
            if login_resp_for_del.status_code == 200:
                token = login_resp_for_del.json().get("access_token")
                if token:
                    headers = {"Authorization": f"Bearer {token}"}
                    user_id = created_user.get("id")
                    if user_id:
                        delete_url = f"{base_url}/api/v1/users/{user_id}"
                        del_resp = requests.delete(delete_url, headers=headers, timeout=timeout)
                        # We won't assert here because we're in cleanup
        except Exception:
            pass

test_login_with_valid_credentials_returns_token()