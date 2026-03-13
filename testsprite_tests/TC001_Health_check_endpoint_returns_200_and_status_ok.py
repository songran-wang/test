import requests

def test_tc001_health_check_endpoint_returns_200_and_status_ok():
    base_url = "http://localhost:8000"
    url = f"{base_url}/api/v1/health"
    headers = {
        "Accept": "application/json"
    }

    try:
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
    except requests.RequestException as e:
        assert False, f"Request failed: {e}"

    assert response.status_code == 200, f"Expected status code 200, got {response.status_code}"
    try:
        data = response.json()
    except ValueError:
        assert False, "Response is not a valid JSON"

    assert "status" in data, "Response JSON missing 'status' field"
    assert data["status"].lower() == "ok", f"Expected status 'ok', got '{data['status']}'"
    assert "app" in data, "Response JSON missing 'app' field"
    assert isinstance(data["app"], dict), "'app' field should be a JSON object"

test_tc001_health_check_endpoint_returns_200_and_status_ok()