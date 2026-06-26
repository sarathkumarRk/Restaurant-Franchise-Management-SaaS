from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.menu_category import MenuCategory
from app.models.branch import Branch
from app.models.franchise import Franchise

from app.schemas.menu_category import (
    MenuCategoryCreate,
    MenuCategoryResponse
)

from app.depen.roles import manager_required


router = APIRouter(
    prefix="/menu-categories",
    tags=["Menu Categories"]
)

@router.post(
    "/",
    response_model=MenuCategoryResponse
)
def create_category(
    category: MenuCategoryCreate,
    db: Session = Depends(get_db),
    current_user=Depends(manager_required)
):

    branch = db.query(
        Branch
    ).filter(
        Branch.id == category.branch_id
    ).first()

    if not branch:
        raise HTTPException(
            status_code=404,
            detail="Branch not found"
        )

    new_category = MenuCategory(
        branch_id=category.branch_id,
        name=category.name
    )

    db.add(new_category)
    db.commit()
    db.refresh(new_category)

    return new_category

@router.get(
    "/",
    response_model=list[MenuCategoryResponse]
)
def get_categories(
    db: Session = Depends(get_db)
):

    return db.query(
        MenuCategory
    ).all()

@router.get(
    "/{category_id}",
    response_model=MenuCategoryResponse
)
def get_category(
    category_id: int,
    db: Session = Depends(get_db)
):

    category = db.query(
        MenuCategory
    ).filter(
        MenuCategory.id == category_id
    ).first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    return category