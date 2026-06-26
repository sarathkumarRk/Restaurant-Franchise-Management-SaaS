from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import Float
from sqlalchemy import String
from sqlalchemy import ForeignKey

from app.database import Base


class Payment(Base):
    __tablename__ = "payments"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    order_id = Column(
        Integer,
        ForeignKey("customer_orders.id"),
        nullable=False
    )

    stripe_payment_id = Column(
        String(255)
    )

    amount = Column(
        Float,
        nullable=False
    )

    status = Column(
        String(50),
        default="pending"
    )