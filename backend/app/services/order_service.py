"""
订单业务逻辑
"""
from decimal import Decimal
from typing import List, Optional

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.order import Order, OrderItem
from app.models.item import Item
from app.models.user import User
from app.schemas.order import OrderCreate, OrderUpdate, OrderItemCreate
from app.schemas.common import PageParams


class OrderService:
    """订单服务"""

    @staticmethod
    async def get_by_id(db: AsyncSession, order_id: str) -> Optional[Order]:
        result = await db.execute(select(Order).where(Order.id == order_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, user: User, data: OrderCreate) -> Order:
        order = Order(
            user_id=user.id,
            status="pending",
            shipping_address=data.shipping_address,
            note=data.note,
        )
        db.add(order)
        await db.flush()
        total = Decimal("0")
        for oi in data.items:
            item_result = await db.execute(select(Item).where(Item.id == oi.item_id))
            item = item_result.scalar_one_or_none()
            if not item:
                raise ValueError(f"商品不存在: {oi.item_id}")
            if item.stock < oi.quantity:
                raise ValueError(f"商品 {item.title} 库存不足")
            subtotal = oi.unit_price * oi.quantity
            total += subtotal
            order_item = OrderItem(
                order_id=order.id,
                item_id=item.id,
                quantity=oi.quantity,
                unit_price=oi.unit_price,
                subtotal=subtotal,
            )
            db.add(order_item)
            item.stock -= oi.quantity
        order.total_amount = total
        await db.flush()
        await db.refresh(order)
        return order

    @staticmethod
    async def update(db: AsyncSession, order: Order, data: OrderUpdate) -> Order:
        update_data = data.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(order, key, value)
        await db.flush()
        await db.refresh(order)
        return order

    @staticmethod
    async def list_by_user_paginated(
        db: AsyncSession,
        user_id: str,
        params: PageParams,
        status_filter: Optional[str] = None,
    ) -> tuple[List[Order], int]:
        q = select(Order).where(Order.user_id == user_id)
        count_q = select(func.count()).select_from(Order).where(Order.user_id == user_id)
        if status_filter:
            q = q.where(Order.status == status_filter)
            count_q = count_q.where(Order.status == status_filter)
        total = (await db.execute(count_q)).scalar() or 0
        q = q.order_by(Order.created_at.desc()).offset((params.page - 1) * params.page_size).limit(params.page_size)
        result = await db.execute(q)
        return list(result.scalars().all()), total

    @staticmethod
    async def list_paginated(
        db: AsyncSession,
        params: PageParams,
        user_id: Optional[str] = None,
        status_filter: Optional[str] = None,
    ) -> tuple[List[Order], int]:
        q = select(Order)
        count_q = select(func.count()).select_from(Order)
        if user_id:
            q = q.where(Order.user_id == user_id)
            count_q = count_q.where(Order.user_id == user_id)
        if status_filter:
            q = q.where(Order.status == status_filter)
            count_q = count_q.where(Order.status == status_filter)
        total = (await db.execute(count_q)).scalar() or 0
        q = q.order_by(Order.created_at.desc()).offset((params.page - 1) * params.page_size).limit(params.page_size)
        result = await db.execute(q)
        return list(result.scalars().all()), total
