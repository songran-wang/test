"""
分类 CRUD 接口
"""
from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.models.category import Category
from app.schemas.category import CategoryCreate, CategoryUpdate, CategoryResponse
from app.schemas.common import PageParams, PaginatedResponse
from app.services.category_service import CategoryService
from app.utils.dependencies import get_current_active_user

router = APIRouter()


@router.post("", response_model=CategoryResponse, status_code=status.HTTP_201_CREATED)
async def create_category(
    body: CategoryCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> Category:
    """创建分类"""
    if await CategoryService.get_by_slug(db, body.slug):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="slug 已存在")
    return await CategoryService.create(db, body)


@router.get("", response_model=list[CategoryResponse])
async def list_categories(
    db: Annotated[AsyncSession, Depends(get_db)],
    parent_id: Optional[str] = Query(None),
) -> list[Category]:
    """分类列表（可选按父级筛选）"""
    categories = await CategoryService.list_all(db, parent_id=parent_id)
    return categories


@router.get("/paginated", response_model=PaginatedResponse[CategoryResponse])
async def list_categories_paginated(
    db: Annotated[AsyncSession, Depends(get_db)],
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    parent_id: Optional[str] = Query(None),
) -> PaginatedResponse[CategoryResponse]:
    """分类列表（分页）"""
    params = PageParams(page=page, page_size=page_size)
    categories, total = await CategoryService.list_paginated(db, params, parent_id=parent_id)
    return PaginatedResponse.create(
        [CategoryResponse.model_validate(c) for c in categories],
        total=total,
        page=params.page,
        page_size=params.page_size,
    )


@router.get("/{category_id}", response_model=CategoryResponse)
async def get_category(
    category_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
) -> Category:
    """根据 ID 获取分类"""
    category = await CategoryService.get_by_id(db, category_id)
    if not category:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="分类不存在")
    return category


@router.patch("/{category_id}", response_model=CategoryResponse)
async def update_category(
    category_id: str,
    body: CategoryUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> Category:
    """更新分类"""
    category = await CategoryService.get_by_id(db, category_id)
    if not category:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="分类不存在")
    if body.slug and body.slug != category.slug and await CategoryService.get_by_slug(db, body.slug):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="slug 已存在")
    return await CategoryService.update(db, category, body)


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_category(
    category_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> None:
    """删除分类"""
    category = await CategoryService.get_by_id(db, category_id)
    if not category:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="分类不存在")
    await db.delete(category)
    await db.flush()
