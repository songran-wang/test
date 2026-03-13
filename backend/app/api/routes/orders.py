"""
订单 CRUD 接口
"""
from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.models.order import Order
from app.schemas.order import OrderCreate, OrderUpdate, OrderResponse
from app.schemas.common import PageParams, PaginatedResponse
from app.services.order_service import OrderService
from app.utils.dependencies import get_current_active_user

router = APIRouter()


@router.post("", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    body: OrderCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> Order:
    """创建订单"""
    try:
        order = await OrderService.create(db, current_user, body)
        return order
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


@router.get("", response_model=PaginatedResponse[OrderResponse])
async def list_my_orders(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    status_filter: Optional[str] = Query(None, alias="status"),
) -> PaginatedResponse[OrderResponse]:
    """当前用户的订单列表（分页）"""
    params = PageParams(page=page, page_size=page_size)
    orders, total = await OrderService.list_by_user_paginated(
        db, current_user.id, params, status_filter=status_filter
    )
    return PaginatedResponse.create(
        [OrderResponse.model_validate(o) for o in orders],
        total=total,
        page=params.page,
        page_size=params.page_size,
    )


@router.get("/admin", response_model=PaginatedResponse[OrderResponse])
async def list_all_orders(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    user_id: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
) -> PaginatedResponse[OrderResponse]:
    """全部订单列表（管理员）"""
    if not current_user.is_superuser:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="需要管理员权限")
    params = PageParams(page=page, page_size=page_size)
    orders, total = await OrderService.list_paginated(
        db, params, user_id=user_id, status_filter=status_filter
    )
    return PaginatedResponse.create(
        [OrderResponse.model_validate(o) for o in orders],
        total=total,
        page=params.page,
        page_size=params.page_size,
    )


@router.get("/{order_id}", response_model=OrderResponse)
async def get_order(
    order_id: str,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> Order:
    """获取订单详情（本人或管理员）"""
    order = await OrderService.get_by_id(db, order_id)
    if not order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="订单不存在")
    if order.user_id != current_user.id and not current_user.is_superuser:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="无权限")
    return order


@router.patch("/{order_id}", response_model=OrderResponse)
async def update_order(
    order_id: str,
    body: OrderUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> Order:
    """更新订单（如状态、地址等）"""
    order = await OrderService.get_by_id(db, order_id)
    if not order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="订单不存在")
    if order.user_id != current_user.id and not current_user.is_superuser:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="无权限")
    return await OrderService.update(db, order, body)
