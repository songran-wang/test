"""
数据库种子数据脚本（示例）
运行: python -m scripts.seed
需先启动前将 DATABASE_URL 指向目标库。
"""
import asyncio
import sys
from pathlib import Path

# 将项目根目录加入 path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from sqlalchemy.ext.asyncio import AsyncSession

from app.database import async_session_factory, init_db
from app.models.user import User
from app.models.category import Category
from app.models.item import Item
from app.utils.security import get_password_hash


async def run():
    await init_db()
    async with async_session_factory() as db:  # type: AsyncSession
        # 检查是否已有数据
        from sqlalchemy import select
        r = await db.execute(select(User).limit(1))
        if r.scalar_one_or_none():
            print("已有用户数据，跳过 seed")
            return

        admin = User(
            email="admin@example.com",
            username="admin",
            hashed_password=get_password_hash("admin123"),
            full_name="管理员",
            is_active=True,
            is_superuser=True,
        )
        db.add(admin)
        await db.flush()

        cat = Category(name="默认分类", slug="default", description="默认分类描述")
        db.add(cat)
        await db.flush()

        item = Item(
            title="示例商品",
            slug="sample-item",
            description="这是一个示例商品",
            price=99.99,
            stock=100,
            category_id=cat.id,
            is_active=True,
        )
        db.add(item)
        await db.commit()
        print("Seed 完成: admin 用户、默认分类、示例商品已创建")


if __name__ == "__main__":
    asyncio.run(run())
