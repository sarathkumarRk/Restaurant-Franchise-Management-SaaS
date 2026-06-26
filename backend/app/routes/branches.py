from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.franchise import Franchise
from app.models.branch import Branch

from app.schemas.branch import (
    BranchCreate,
    BranchResponse
)

from app.depen.roles import owner_required


router = APIRouter(
    prefix="/branches",
    tags=["Branches"]
)

@router.post(
    "/",
    response_model=BranchResponse
)
def create_branch(
    branch: BranchCreate,
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    franchise = db.query(
        Franchise
    ).filter(
        Franchise.id == branch.franchise_id,
        Franchise.owner_id == current_user.id
    ).first()

    if not franchise:
        raise HTTPException(
            status_code=404,
            detail="Franchise not found"
        )

    branch_count = db.query(
        Branch
    ).filter(
        Branch.franchise_id == franchise.id
    ).count()

    if (
        franchise.subscription_plan == "basic"
        and branch_count >= 2
    ):
        raise HTTPException(
            status_code=400,
            detail="Basic plan allows only 2 branches"
        )

    new_branch = Branch(
        franchise_id=branch.franchise_id,
        branch_name=branch.branch_name,
        address=branch.address,
        phone=branch.phone
    )

    db.add(new_branch)
    db.commit()
    db.refresh(new_branch)

    return new_branch

@router.get(
    "/",
    response_model=list[BranchResponse]
)
def get_branches(
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    branches = (
        db.query(Branch)
        .join(
            Franchise,
            Branch.franchise_id == Franchise.id
        )
        .filter(
            Franchise.owner_id == current_user.id
        )
        .all()
    )

    return branches

@router.get(
    "/{branch_id}",
    response_model=BranchResponse
)
def get_branch(
    branch_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    branch = (
        db.query(Branch)
        .join(
            Franchise,
            Branch.franchise_id == Franchise.id
        )
        .filter(
            Branch.id == branch_id,
            Franchise.owner_id == current_user.id
        )
        .first()
    )

    if not branch:
        raise HTTPException(
            status_code=404,
            detail="Branch not found"
        )

    return branch