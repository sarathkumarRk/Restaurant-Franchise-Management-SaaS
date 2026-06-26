from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.customer_order import CustomerOrder
from app.models.payment import Payment
from app.models.order_item import OrderItem
from app.models.inventory import Inventory

from app.depen.roles import customer_required

import stripe
from app.config import STRIPE_SECRET_KEY

stripe.api_key = STRIPE_SECRET_KEY

from app.services.email_service import (
    send_payment_receipt_email
)

router = APIRouter(
    prefix="/payments",
    tags=["Payments"]
)


@router.post(
    "/{order_id}/checkout"
)
def create_checkout_session(
    order_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    order = db.query(
        CustomerOrder
    ).filter(
        CustomerOrder.id == order_id,
        CustomerOrder.customer_id == current_user.id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    session = stripe.checkout.Session.create(
        payment_method_types=["card"],
        line_items=[
            {
                "price_data": {
                    "currency": "usd",
                    "product_data": {
                        "name": f"Order #{order.id}"
                    },
                    "unit_amount": int(
                        order.total_amount * 100
                    )
                },
                "quantity": 1
            }
        ],
        mode="payment",
        success_url="http://localhost:5173/payment-success",
    )

    return {
        "checkout_url": session.url
    }

@router.put(
    "/{order_id}/complete"
)
async def complete_payment(
    order_id: int,
    stripe_payment_id: str,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    order = db.query(
        CustomerOrder
    ).filter(
        CustomerOrder.id == order_id,
        CustomerOrder.customer_id == current_user.id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    payment = Payment(
        order_id=order.id,
        stripe_payment_id=stripe_payment_id,
        amount=order.total_amount,
        status="paid"
    )

    db.add(payment)

    order.payment_status = "paid"

    order_items = db.query(
        OrderItem
    ).filter(
        OrderItem.order_id == order.id
    ).all()

    for item in order_items:

        inventory = db.query(
            Inventory
        ).filter(
            Inventory.branch_id == order.branch_id
        ).first()

        if inventory:

            if inventory.quantity < item.quantity:
                raise HTTPException(
                    status_code=400,
                    detail="Insufficient inventory"
                )

            inventory.quantity -= item.quantity

    db.commit()

    await send_payment_receipt_email(
        current_user.email
    )

    return {
        "message": "Payment completed successfully"
    }


@router.get("/")
def get_payments(
    db: Session = Depends(get_db)
):

    return db.query(
        Payment
    ).all()