"""
认证接口测试
"""
import pytest
from httpx import AsyncClient

from app.models.user import User


@pytest.mark.asyncio
async def test_register_and_login(client: AsyncClient):
    # 注册
    resp = await client.post(
        "/api/v1/users",
        json={
            "email": "auth@example.com",
            "username": "authuser",
            "password": "password123",
            "full_name": "Auth User",
        },
    )
    assert resp.status_code == 201
    user_data = resp.json()
    assert user_data["email"] == "auth@example.com"
    assert user_data["username"] == "authuser"
    assert "hashed_password" not in user_data

    # 登录
    login_resp = await client.post(
        "/api/v1/auth/login",
        json={"username": "authuser", "password": "password123"},
    )
    assert login_resp.status_code == 200
    token_data = login_resp.json()
    assert "access_token" in token_data
    assert token_data.get("token_type") == "bearer"


@pytest.mark.asyncio
async def test_login_wrong_password(client: AsyncClient, test_user: User):
    resp = await client.post(
        "/api/v1/auth/login",
        json={"username": test_user.username, "password": "wrong"},
    )
    assert resp.status_code == 401
