"""
分类相关模式
"""
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class CategoryBase(BaseModel):
    """分类基础字段"""

    name: str = Field(..., min_length=1, max_length=128)
    slug: str = Field(..., min_length=1, max_length=128)
    description: Optional[str] = None
    parent_id: Optional[str] = None


class CategoryCreate(CategoryBase):
    """创建分类"""
    pass


class CategoryUpdate(BaseModel):
    """更新分类"""

    name: Optional[str] = Field(None, min_length=1, max_length=128)
    slug: Optional[str] = Field(None, min_length=1, max_length=128)
    description: Optional[str] = None
    parent_id: Optional[str] = None


class CategoryResponse(CategoryBase):
    """分类响应"""

    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
