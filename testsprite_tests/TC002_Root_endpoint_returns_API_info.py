import requests

def test_root_endpoint_returns_api_info():
    base_url = "http://localhost:8000"
    url = f"{base_url}/"
    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()
        data = response.json()
        assert response.status_code == 200, f"Expected status code 200, got {response.status_code}"
        assert "app" in data, "Response JSON does not contain 'app'"
        assert "apiPrefix" in data, "Response JSON does not contain 'apiPrefix'"
    except requests.RequestException as e:
        assert False, f"Request to {url} failed: {e}"
    except ValueError:
        assert False, "Response content is not valid JSON"

test_root_endpoint_returns_api_info()