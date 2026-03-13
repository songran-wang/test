"""
路由模块
"""
from fastapi import APIRouter

from app.api.routes import auth, users, items, categories, orders, health

api_router = APIRouter()

api_router.include_router(health.router, prefix="/health", tags=["健康检查"])
api_router.include_router(auth.router, prefix="/auth", tags=["认证"])
api_router.include_router(users.router, prefix="/users", tags=["用户"])
api_router.include_router(categories.router, prefix="/categories", tags=["分类"])
api_router.include_router(items.router, prefix="/items", tags=["商品"])
api_router.include_router(orders.router, prefix="/orders", tags=["订单"])
