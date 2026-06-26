from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.customer_order import CustomerOrder
from app.models.order_item import OrderItem
from app.models.menu_item import MenuItem
from app.models.inventory import Inventory
from app.models.employee import Employee

from app.schemas.customer_order import (
    CustomerOrderCreate,
    CustomerOrderResponse
)

from app.schemas.order_item import (
    OrderItemCreate,
    OrderItemResponse
)

from app.depen.roles import (
    customer_required,
    manager_required
)

from app.services.email_service import (
    send_order_confirmation_email
)

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)


@router.post(
    "/",
    response_model=CustomerOrderResponse
)
async def create_order(
    order: CustomerOrderCreate,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    total_amount = 0

    for item in order.items:

        menu_item = db.query(
            MenuItem
        ).filter(
            MenuItem.id == item.menu_item_id
        ).first()

        if not menu_item:
            raise HTTPException(
                status_code=404,
                detail="Menu item not found"
            )

        if not menu_item.is_available:
            raise HTTPException(
                status_code=400,
                detail=f"{menu_item.name} is not available"
            )

        total_amount += (
            menu_item.price * item.quantity
        )

    new_order = CustomerOrder(
        customer_id=current_user.id,
        branch_id=order.branch_id,
        total_amount=total_amount,
        payment_status="pending",
        order_status="pending"
    )

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    for item in order.items:

        menu_item = db.query(
            MenuItem
        ).filter(
            MenuItem.id == item.menu_item_id
        ).first()

        new_order_item = OrderItem(
            order_id=new_order.id,
            menu_item_id=item.menu_item_id,
            quantity=item.quantity,
            price=menu_item.price
        )

        db.add(new_order_item)

    db.commit()

    await send_order_confirmation_email(
        current_user.email
    )

    return new_order


@router.get(
    "/",
    response_model=list[CustomerOrderResponse]
)
def get_orders(
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    return db.query(
        CustomerOrder
    ).filter(
        CustomerOrder.customer_id == current_user.id
    ).all()


@router.get(
    "/{order_id}",
    response_model=CustomerOrderResponse
)
def get_order(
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

    return order


@router.put(
    "/{order_id}/status"
)
def update_order_status(
    order_id: int,
    status: str,
    db: Session = Depends(get_db),
    current_user=Depends(manager_required)
):

    order = db.query(
        CustomerOrder
    ).filter(
        CustomerOrder.id == order_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    employee = db.query(
        Employee
    ).filter(
        Employee.user_id == current_user.id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Manager not found"
        )

    if employee.branch_id != order.branch_id:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    if order.payment_status != "paid":
        raise HTTPException(
            status_code=400,
            detail="Payment not completed"
        )

    allowed_status = [
        "pending",
        "confirmed",
        "preparing",
        "ready",
        "completed"
    ]

    if status not in allowed_status:
        raise HTTPException(
            status_code=400,
            detail="Invalid status"
        )

    order.order_status = status

    db.commit()

    return {
        "message": "Order updated successfully",
        "status": status
    }