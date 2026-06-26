from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.employee import Employee
from app.models.branch import Branch
from app.models.franchise import Franchise

from app.schemas.employee import (
    EmployeeCreate,
    EmployeeResponse
)

from app.depen.roles import (
    owner_or_manager_required
)

from app.services.email_service import (
    send_employee_invitation_email
)

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)


@router.post(
    "/",
    response_model=EmployeeResponse
)
async def create_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db),
    current_user=Depends(owner_or_manager_required)
):

    if current_user.role == "owner":

        branch = (
            db.query(Branch)
            .join(
                Franchise,
                Branch.franchise_id == Franchise.id
            )
            .filter(
                Branch.id == employee.branch_id,
                Franchise.owner_id == current_user.id
            )
            .first()
        )

    else:

        manager = (
            db.query(Employee)
            .filter(
                Employee.user_id == current_user.id
            )
            .first()
        )

        if not manager:
            raise HTTPException(
                status_code=404,
                detail="Manager record not found"
            )

        branch = (
            db.query(Branch)
            .filter(
                Branch.id == employee.branch_id,
                Branch.id == manager.branch_id
            )
            .first()
        )

    if not branch:
        raise HTTPException(
            status_code=404,
            detail="Branch not found"
        )

    franchise = (
        db.query(Franchise)
        .filter(
            Franchise.id == branch.franchise_id
        )
        .first()
    )

    employee_count = (
        db.query(Employee)
        .join(
            Branch,
            Employee.branch_id == Branch.id
        )
        .filter(
            Branch.franchise_id == franchise.id
        )
        .count()
    )

    if (
        franchise.subscription_plan == "basic"
        and employee_count >= 10
    ):
        raise HTTPException(
            status_code=400,
            detail="Basic plan allows only 10 employees"
        )

    new_employee = Employee(
        branch_id=employee.branch_id,
        user_id=employee.user_id,
        designation=employee.designation,
        salary=employee.salary
    )

    db.add(new_employee)
    db.commit()
    db.refresh(new_employee)

    user = (
        db.query(User)
        .filter(
            User.id == employee.user_id
        )
        .first()
    )

    if user:
        await send_employee_invitation_email(
            user.email
        )

    return new_employee


@router.get(
    "/",
    response_model=list[EmployeeResponse]
)
def get_employees(
    db: Session = Depends(get_db),
    current_user=Depends(owner_or_manager_required)
):

    if current_user.role == "owner":

        employees = (
            db.query(Employee)
            .join(
                Branch,
                Employee.branch_id == Branch.id
            )
            .join(
                Franchise,
                Branch.franchise_id == Franchise.id
            )
            .filter(
                Franchise.owner_id == current_user.id
            )
            .all()
        )

    else:

        manager = (
            db.query(Employee)
            .filter(
                Employee.user_id == current_user.id
            )
            .first()
        )

        if not manager:
            raise HTTPException(
                status_code=404,
                detail="Manager record not found"
            )

        employees = (
            db.query(Employee)
            .filter(
                Employee.branch_id == manager.branch_id
            )
            .all()
        )

    return employees


@router.get(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def get_employee(
    employee_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(owner_or_manager_required)
):

    if current_user.role == "owner":

        employee = (
            db.query(Employee)
            .join(
                Branch,
                Employee.branch_id == Branch.id
            )
            .join(
                Franchise,
                Branch.franchise_id == Franchise.id
            )
            .filter(
                Employee.id == employee_id,
                Franchise.owner_id == current_user.id
            )
            .first()
        )

    else:

        manager = (
            db.query(Employee)
            .filter(
                Employee.user_id == current_user.id
            )
            .first()
        )

        if not manager:
            raise HTTPException(
                status_code=404,
                detail="Manager record not found"
            )

        employee = (
            db.query(Employee)
            .filter(
                Employee.id == employee_id,
                Employee.branch_id == manager.branch_id
            )
            .first()
        )

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee
