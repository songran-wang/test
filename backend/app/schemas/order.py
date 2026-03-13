"""
订单相关模式
"""
from datetime import datetime
from decimal import Decimal
from typing import List, Optional

from pydantic import BaseModel, Field


class OrderItemBase(BaseModel):
    """订单项基础"""

    item_id: str
    quantity: int = Field(..., ge=1)
    unit_price: Decimal = Field(..., ge=0)


class OrderItemCreate(OrderItemBase):
    """创建订单项"""
    pass


class OrderItemResponse(OrderItemBase):
    """订单项响应"""

    id: str
    order_id: str
    subtotal: Decimal
    created_at: datetime

    class Config:
        from_attributes = True


class OrderBase(BaseModel):
    """订单基础"""

    shipping_address: Optional[str] = None
    note: Optional[str] = None


class OrderCreate(OrderBase):
    """创建订单（含订单项）"""

    items: List[OrderItemCreate] = Field(..., min_length=1)


class OrderUpdate(BaseModel):
    """更新订单"""

    status: Optional[str] = Field(None, pattern="^(pending|paid|shipped|completed|cancelled)$")
    shipping_address: Optional[str] = None
    note: Optional[str] = None


class OrderResponse(OrderBase):
    """订单响应"""

    id: str
    user_id: str
    status: str
    total_amount: Decimal
    order_items: List[OrderItemResponse] = []
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
