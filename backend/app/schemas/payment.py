from pydantic import BaseModel


class PaymentResponse(BaseModel):
    id: int
    order_id: int
    stripe_payment_id: str | None
    amount: float
    status: str

    class Config:
        from_attributes = True