import requests

BASE_URL = "http://localhost:8000"
API_PREFIX = "/api/v1"
USERS_ENDPOINT = f"{BASE_URL}{API_PREFIX}/users"
TIMEOUT = 30

def test_user_registration_creates_user():
    # Define a valid user registration payload
    payload = {
        "email": "testuser_tc003@example.com",
        "password": "StrongPassword123!",
        "full_name": "Test User"
    }
    headers = {
        "Content-Type": "application/json"
    }
    response = None
    created_user_id = None

    try:
        response = requests.post(USERS_ENDPOINT, json=payload, headers=headers, timeout=TIMEOUT)
        # Assert the response status code is 201 Created
        assert response.status_code == 201, f"Expected status code 201, got {response.status_code}"
        response_json = response.json()

        # Assert the response contains expected user data
        assert "id" in response_json, "Response JSON missing 'id'"
        created_user_id = response_json["id"]
        assert response_json.get("email") == payload["email"], "Response email does not match"

    finally:
        # Cleanup: Delete the created user if id is available (requires auth)
        if created_user_id:
            # To delete a user we need authentication, but this test case has no auth instructions,
            # so deletion cannot be performed here.
            # If auth was available, implement deletion logic here.
            pass

test_user_registration_creates_user()
