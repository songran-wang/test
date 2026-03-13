"""
商品业务逻辑
"""
from decimal import Decimal
from typing import List, Optional

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.item import Item
from app.schemas.item import ItemCreate, ItemUpdate
from app.schemas.common import PageParams


class ItemService:
    """商品服务"""

    @staticmethod
    async def get_by_id(db: AsyncSession, item_id: str) -> Optional[Item]:
        result = await db.execute(select(Item).where(Item.id == item_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_by_slug(db: AsyncSession, slug: str) -> Optional[Item]:
        result = await db.execute(select(Item).where(Item.slug == slug))
        return result.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data: ItemCreate) -> Item:
        item = Item(
            title=data.title,
            slug=data.slug,
            description=data.description,
            price=data.price,
            stock=data.stock,
            image_url=data.image_url,
            category_id=data.category_id,
            is_active=data.is_active,
        )
        db.add(item)
        await db.flush()
        await db.refresh(item)
        return item

    @staticmethod
    async def update(db: AsyncSession, item: Item, data: ItemUpdate) -> Item:
        update_data = data.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(item, key, value)
        await db.flush()
        await db.refresh(item)
        return item

    @staticmethod
    async def list_paginated(
        db: AsyncSession,
        params: PageParams,
        category_id: Optional[str] = None,
        is_active: Optional[bool] = None,
    ) -> tuple[List[Item], int]:
        q = select(Item)
        count_q = select(func.count()).select_from(Item)
        if category_id is not None:
            q = q.where(Item.category_id == category_id)
            count_q = count_q.where(Item.category_id == category_id)
        if is_active is not None:
            q = q.where(Item.is_active == is_active)
            count_q = count_q.where(Item.is_active == is_active)
        total = (await db.execute(count_q)).scalar() or 0
        q = q.offset((params.page - 1) * params.page_size).limit(params.page_size)
        result = await db.execute(q)
        items = list(result.scalars().all())
        return items, total

    @staticmethod
    async def delete(db: AsyncSession, item: Item) -> None:
        await db.delete(item)
        await db.flush()
