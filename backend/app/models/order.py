"""
订单模型
"""
from decimal import Decimal
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import DECIMAL, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base
from app.models.base import TimestampMixin, UUIDMixin

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.item import Item


class Order(Base, UUIDMixin, TimestampMixin):
    """订单表"""

    __tablename__ = "orders"

    user_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    status: Mapped[str] = mapped_column(
        String(32),
        default="pending",
        nullable=False,
        index=True,
    )  # pending, paid, shipped, completed, cancelled
    total_amount: Mapped[Decimal] = mapped_column(DECIMAL(12, 2), default=0, nullable=False)
    shipping_address: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    note: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)

    user: Mapped["User"] = relationship(
        "User",
        back_populates="orders",
        lazy="joined",
    )
    order_items: Mapped[List["OrderItem"]] = relationship(
        "OrderItem",
        back_populates="order",
        lazy="selectin",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        return f"<Order(id={self.id}, status={self.status})>"


class OrderItem(Base, UUIDMixin, TimestampMixin):
    """订单明细表"""

    __tablename__ = "order_items"

    order_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("orders.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    item_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("items.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    quantity: Mapped[int] = mapped_column(Integer, nullable=False)
    unit_price: Mapped[Decimal] = mapped_column(DECIMAL(12, 2), nullable=False)
    subtotal: Mapped[Decimal] = mapped_column(DECIMAL(12, 2), nullable=False)

    order: Mapped["Order"] = relationship(
        "Order",
        back_populates="order_items",
        lazy="joined",
    )
    item: Mapped["Item"] = relationship(
        "Item",
        back_populates="order_items",
        lazy="joined",
    )

    def __repr__(self) -> str:
        return f"<OrderItem(order_id={self.order_id}, item_id={self.item_id})>"
