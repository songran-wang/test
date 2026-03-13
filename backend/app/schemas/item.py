"""
商品相关模式
"""
from datetime import datetime
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel, Field


class ItemBase(BaseModel):
    """商品基础字段"""

    title: str = Field(..., min_length=1, max_length=256)
    slug: str = Field(..., min_length=1, max_length=256)
    description: Optional[str] = None
    price: Decimal = Field(..., ge=0)
    stock: int = Field(0, ge=0)
    image_url: Optional[str] = None
    category_id: Optional[str] = None
    is_active: bool = True


class ItemCreate(ItemBase):
    """创建商品"""
    pass


class ItemUpdate(BaseModel):
    """更新商品（全部可选）"""

    title: Optional[str] = Field(None, min_length=1, max_length=256)
    slug: Optional[str] = Field(None, min_length=1, max_length=256)
    description: Optional[str] = None
    price: Optional[Decimal] = Field(None, ge=0)
    stock: Optional[int] = Field(None, ge=0)
    image_url: Optional[str] = None
    category_id: Optional[str] = None
    is_active: Optional[bool] = None


class ItemResponse(ItemBase):
    """商品响应"""

    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
