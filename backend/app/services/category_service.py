"""
分类业务逻辑
"""
from typing import List, Optional

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.category import Category
from app.schemas.category import CategoryCreate, CategoryUpdate
from app.schemas.common import PageParams


class CategoryService:
    """分类服务"""

    @staticmethod
    async def get_by_id(db: AsyncSession, category_id: str) -> Optional[Category]:
        result = await db.execute(select(Category).where(Category.id == category_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_by_slug(db: AsyncSession, slug: str) -> Optional[Category]:
        result = await db.execute(select(Category).where(Category.slug == slug))
        return result.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data: CategoryCreate) -> Category:
        category = Category(
            name=data.name,
            slug=data.slug,
            description=data.description,
            parent_id=data.parent_id,
        )
        db.add(category)
        await db.flush()
        await db.refresh(category)
        return category

    @staticmethod
    async def update(db: AsyncSession, category: Category, data: CategoryUpdate) -> Category:
        update_data = data.model_dump(exclude_unset=True)
        for key, value in update_data.items():
            setattr(category, key, value)
        await db.flush()
        await db.refresh(category)
        return category

    @staticmethod
    async def list_all(db: AsyncSession, parent_id: Optional[str] = None) -> List[Category]:
        q = select(Category)
        if parent_id is not None:
            q = q.where(Category.parent_id == parent_id)
        q = q.order_by(Category.name)
        result = await db.execute(q)
        return list(result.scalars().all())

    @staticmethod
    async def list_paginated(
        db: AsyncSession,
        params: PageParams,
        parent_id: Optional[str] = None,
    ) -> tuple[List[Category], int]:
        q = select(Category)
        count_q = select(func.count()).select_from(Category)
        if parent_id is not None:
            q = q.where(Category.parent_id == parent_id)
            count_q = count_q.where(Category.parent_id == parent_id)
        total = (await db.execute(count_q)).scalar() or 0
        q = q.order_by(Category.name).offset((params.page - 1) * params.page_size).limit(params.page_size)
        result = await db.execute(q)
        return list(result.scalars().all()), total
