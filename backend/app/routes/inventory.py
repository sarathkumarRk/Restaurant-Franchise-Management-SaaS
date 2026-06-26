from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.inventory import Inventory
from app.models.branch import Branch
from app.models.employee import Employee

from app.schemas.inventory import (
    InventoryCreate,
    InventoryResponse
)

from app.depen.roles import (
    manager_required,
    employee_required
)

from app.services.email_service import (
    send_low_stock_alert_email
)

router = APIRouter(
    prefix="/inventory",
    tags=["Inventory"]
)


@router.post(
    "/",
    response_model=InventoryResponse
)
def create_inventory(
    inventory: InventoryCreate,
    db: Session = Depends(get_db),
    current_user=Depends(manager_required)
):

    branch = db.query(
        Branch
    ).filter(
        Branch.id == inventory.branch_id
    ).first()

    if not branch:
        raise HTTPException(
            status_code=404,
            detail="Branch not found"
        )

    new_inventory = Inventory(
        branch_id=inventory.branch_id,
        item_name=inventory.item_name,
        quantity=inventory.quantity,
        minimum_stock=inventory.minimum_stock
    )

    db.add(new_inventory)
    db.commit()
    db.refresh(new_inventory)

    return new_inventory


@router.get(
    "/",
    response_model=list[InventoryResponse]
)
def get_inventory(
    db: Session = Depends(get_db)
):

    return db.query(
        Inventory
    ).all()


@router.put(
    "/{inventory_id}/update-stock"
)
async def update_stock(
    inventory_id: int,
    quantity: int,
    db: Session = Depends(get_db),
    current_user=Depends(employee_required)
):

    inventory = db.query(
        Inventory
    ).filter(
        Inventory.id == inventory_id
    ).first()

    if not inventory:
        raise HTTPException(
            status_code=404,
            detail="Inventory item not found"
        )

    employee = db.query(
        Employee
    ).filter(
        Employee.user_id == current_user.id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    if employee.branch_id != inventory.branch_id:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    new_quantity = inventory.quantity + quantity

    if new_quantity < 0:
        raise HTTPException(
            status_code=400,
            detail="Inventory cannot go below zero"
        )

    inventory.quantity = new_quantity

    db.commit()
    db.refresh(inventory)

    low_stock = (
        inventory.quantity
        <= inventory.minimum_stock
    )

    if low_stock:
        await send_low_stock_alert_email(
            "owner@gmail.com",
            inventory.item_name
        )

    return {
        "message": "Inventory updated",
        "quantity": inventory.quantity,
        "low_stock": low_stock
    }