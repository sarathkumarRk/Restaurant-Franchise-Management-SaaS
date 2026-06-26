from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.menu_item import MenuItem
from app.models.menu_category import MenuCategory
from app.models.employee import Employee

from app.schemas.menu_item import (
    MenuItemCreate,
    MenuItemResponse
)

from app.depen.roles import manager_required

router = APIRouter(
    prefix="/menu-items",
    tags=["Menu Items"]
)


@router.post(
    "/",
    response_model=MenuItemResponse
)
def create_menu_item(
    item: MenuItemCreate,
    db: Session = Depends(get_db),
    current_user=Depends(manager_required)
):

    category = db.query(
        MenuCategory
    ).filter(
        MenuCategory.id == item.category_id
    ).first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    employee = db.query(
        Employee
    ).filter(
        Employee.user_id == current_user.id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Manager record not found"
        )

    if employee.branch_id != category.branch_id:
        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    new_item = MenuItem(
        category_id=item.category_id,
        name=item.name,
        description=item.description,
        price=item.price,
        image_url=item.image_url
    )

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item

@router.get(
    "/",
    response_model=list[MenuItemResponse]
)
def get_menu_items(
    db: Session = Depends(get_db)
):

    return db.query(
        MenuItem
    ).all()

@router.get(
    "/{item_id}",
    response_model=MenuItemResponse
)
def get_menu_item(
    item_id: int,
    db: Session = Depends(get_db)
):

    item = db.query(
        MenuItem
    ).filter(
        MenuItem.id == item_id
    ).first()

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Menu item not found"
        )

    return item