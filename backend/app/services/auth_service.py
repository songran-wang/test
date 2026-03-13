"""
认证业务逻辑
"""
from typing import Optional

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User
from app.schemas.auth import TokenPayload
from app.utils.security import (
    verify_password,
    create_access_token,
    create_refresh_token,
    decode_token,
)
from app.config import get_settings

settings = get_settings()


class AuthService:
    """认证服务"""

    @staticmethod
    async def authenticate(
        db: AsyncSession,
        username_or_email: str,
        password: str,
    ) -> Optional[User]:
        """用户名/邮箱 + 密码认证"""
        from app.services.user_service import UserService

        user = await UserService.get_by_username(db, username_or_email)
        if not user:
            user = await UserService.get_by_email(db, username_or_email)
        if not user or not verify_password(password, user.hashed_password):
            return None
        if not user.is_active:
            return None
        return user

    @staticmethod
    def create_tokens(user: User) -> tuple[str, str]:
        """生成 access + refresh token"""
        access = create_access_token(str(user.id), user.username)
        refresh = create_refresh_token(str(user.id), user.username)
        return access, refresh

    @staticmethod
    def get_expires_in_seconds() -> int:
        return settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60

    @staticmethod
    async def get_user_from_refresh_token(
        db: AsyncSession,
        refresh_token: str,
    ) -> Optional[User]:
        """用 refresh token 取用户"""
        payload = decode_token(refresh_token)
        if not payload or payload.get("type") != "refresh":
            return None
        user_id = payload.get("sub")
        if not user_id:
            return None
        from app.services.user_service import UserService
        return await UserService.get_by_id(db, user_id)
