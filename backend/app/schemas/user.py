"""
用户相关模式
"""
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class UserBase(BaseModel):
    """用户基础字段"""

    email: EmailStr
    username: str = Field(..., min_length=2, max_length=64)
    full_name: Optional[str] = Field(None, max_length=128)
    bio: Optional[str] = None
    is_active: bool = True


class UserCreate(UserBase):
    """创建用户"""

    password: str = Field(..., min_length=8, max_length=128)


class UserUpdate(BaseModel):
    """更新用户（全部可选）"""

    email: Optional[EmailStr] = None
    username: Optional[str] = Field(None, min_length=2, max_length=64)
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None
    bio: Optional[str] = None
    is_active: Optional[bool] = None
    password: Optional[str] = Field(None, min_length=8)


class UserResponse(UserBase):
    """用户响应（不含密码）"""

    id: str
    avatar_url: Optional[str] = None
    is_superuser: bool = False
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class UserInDB(UserResponse):
    """数据库中的用户（含哈希密码，仅内部使用）"""

    hashed_password: str
