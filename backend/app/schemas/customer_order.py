from pydantic import BaseModel
from datetime import datetime

from app.schemas.order_item import OrderItemCreate


class CustomerOrderCreate(BaseModel):
    branch_id: int
    total_amount: float
    items: list[OrderItemCreate]


class CustomerOrderResponse(BaseModel):
    id: int
    customer_id: int
    branch_id: int
    total_amount: float
    payment_status: str
    order_status: str
    created_at: datetime

    class Config:
        from_attributes = True