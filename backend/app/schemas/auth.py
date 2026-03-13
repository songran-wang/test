"""
认证相关模式
"""
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class LoginRequest(BaseModel):
    """登录请求"""

    username: str  # 支持用户名或邮箱
    password: str = Field(..., min_length=1)


class Token(BaseModel):
    """Token 响应"""

    access_token: str
    refresh_token: Optional[str] = None
    token_type: str = "bearer"
    expires_in: int  # 秒


class TokenPayload(BaseModel):
    """JWT 载荷"""

    sub: str  # user id
    username: str
    exp: int
    iat: int
    type: str = "access"  # access | refresh


class RefreshRequest(BaseModel):
    """刷新 Token 请求"""

    refresh_token: str


class PasswordChange(BaseModel):
    """修改密码"""

    old_password: str
    new_password: str = Field(..., min_length=8)
