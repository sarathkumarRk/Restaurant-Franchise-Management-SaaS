from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.franchise import Franchise

from app.schemas.franchise import (
    FranchiseCreate,
    FranchiseResponse
)

from app.depen.roles import owner_required


router = APIRouter(
    prefix="/franchises",
    tags=["Franchises"]
)


@router.post(
    "/",
    response_model=FranchiseResponse
)
def create_franchise(
    franchise: FranchiseCreate,
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    existing_franchise = db.query(
        Franchise
    ).filter(
        Franchise.owner_id == current_user.id
    ).first()

    if existing_franchise:
        raise HTTPException(
            status_code=400,
            detail="Franchise already exists"
        )

    new_franchise = Franchise(
        owner_id=current_user.id,
        franchise_name=franchise.franchise_name,
        subscription_plan=franchise.subscription_plan
    )

    db.add(new_franchise)
    db.commit()
    db.refresh(new_franchise)

    return new_franchise


@router.get(
    "/",
    response_model=list[FranchiseResponse]
)
def get_franchises(
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    franchises = db.query(
        Franchise
    ).filter(
        Franchise.owner_id == current_user.id
    ).all()

    return franchises


@router.get(
    "/{franchise_id}",
    response_model=FranchiseResponse
)
def get_franchise(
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

    return franchise