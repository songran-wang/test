"""
商品 CRUD 接口
"""
from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.models.item import Item
from app.schemas.item import ItemCreate, ItemUpdate, ItemResponse
from app.schemas.common import PageParams, PaginatedResponse
from app.services.item_service import ItemService
from app.utils.dependencies import get_current_user, get_current_active_user

router = APIRouter()


@router.post("", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
async def create_item(
    body: ItemCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> Item:
    """创建商品（需登录）"""
    if await ItemService.get_by_slug(db, body.slug):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="slug 已存在")
    return await ItemService.create(db, body)


@router.get("", response_model=PaginatedResponse[ItemResponse])
async def list_items(
    db: Annotated[AsyncSession, Depends(get_db)],
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    category_id: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
) -> PaginatedResponse[ItemResponse]:
    """商品列表（分页，可按分类、是否上架筛选）"""
    params = PageParams(page=page, page_size=page_size)
    items, total = await ItemService.list_paginated(db, params, category_id=category_id, is_active=is_active)
    return PaginatedResponse.create(
        [ItemResponse.model_validate(i) for i in items],
        total=total,
        page=params.page,
        page_size=params.page_size,
    )


@router.get("/{item_id}", response_model=ItemResponse)
async def get_item(
    item_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
) -> Item:
    """根据 ID 获取商品"""
    item = await ItemService.get_by_id(db, item_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="商品不存在")
    return item


@router.get("/slug/{slug}", response_model=ItemResponse)
async def get_item_by_slug(
    slug: str,
    db: Annotated[AsyncSession, Depends(get_db)],
) -> Item:
    """根据 slug 获取商品"""
    item = await ItemService.get_by_slug(db, slug)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="商品不存在")
    return item


@router.patch("/{item_id}", response_model=ItemResponse)
async def update_item(
    item_id: str,
    body: ItemUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> Item:
    """更新商品"""
    item = await ItemService.get_by_id(db, item_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="商品不存在")
    if body.slug and body.slug != item.slug and await ItemService.get_by_slug(db, body.slug):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="slug 已存在")
    return await ItemService.update(db, item, body)


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_item(
    item_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> None:
    """删除商品"""
    item = await ItemService.get_by_id(db, item_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="商品不存在")
    await ItemService.delete(db, item)
