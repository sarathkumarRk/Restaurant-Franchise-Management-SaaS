from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.franchise import Franchise

from app.depen.roles import owner_required

import stripe

from app.config import (
    STRIPE_SECRET_KEY
)

stripe.api_key = STRIPE_SECRET_KEY

router = APIRouter(
    prefix="/subscriptions",
    tags=["Subscriptions"]
)

@router.post(
    "/checkout"
)
def subscription_checkout(
    plan: str,
    current_user=Depends(owner_required)
):

    if plan not in [
        "basic",
        "pro"
    ]:
        raise HTTPException(
            status_code=400,
            detail="Invalid plan"
        )

    amount = 1000

    if plan == "pro":
        amount = 5000

    session = stripe.checkout.Session.create(
        payment_method_types=["card"],
        line_items=[
            {
                "price_data": {
                    "currency": "usd",
                    "product_data": {
                        "name": f"{plan} subscription"
                    },
                    "unit_amount": amount
                },
                "quantity": 1
            }
        ],
        mode="payment",
        success_url="http://localhost:5173/success",
        cancel_url="http://localhost:5173/cancel"
    )

    return {
        "checkout_url": session.url
    }

@router.put(
    "/complete"
)
def complete_subscription(
    franchise_id: int,
    plan: str,
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    franchise = db.query(
        Franchise
    ).filter(
        Franchise.id == franchise_id,
        Franchise.owner_id == current_user.id
    ).first()

    if not franchise:
        raise HTTPException(
            status_code=404,
            detail="Franchise not found"
        )

    franchise.subscription_plan = plan

    db.commit()

    return {
        "message": "Subscription updated",
        "plan": plan
    }

@router.get(
    "/{franchise_id}"
)
def get_subscription(
    franchise_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    franchise = db.query(
        Franchise
    ).filter(
        Franchise.id == franchise_id,
        Franchise.owner_id == current_user.id
    ).first()

    if not franchise:
        raise HTTPException(
            status_code=404,
            detail="Franchise not found"
        )

    return {
        "subscription_plan":
        franchise.subscription_plan
    }