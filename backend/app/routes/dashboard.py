from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db

from app.models.branch import Branch
from app.models.employee import Employee
from app.models.customer_order import CustomerOrder
from app.models.franchise import Franchise
from app.models.inventory import Inventory

from app.depen.roles import (
    owner_required,
    manager_required,
    employee_required
)

from app.services.email_service import (
    send_monthly_sales_summary_email
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/owner")
async def owner_dashboard(
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    total_branches = (
        db.query(Branch)
        .join(
            Franchise,
            Branch.franchise_id == Franchise.id
        )
        .filter(
            Franchise.owner_id == current_user.id
        )
        .count()
    )

    active_employees = (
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
        .count()
    )

    total_revenue = (
        db.query(
            func.sum(
                CustomerOrder.total_amount
            )
        )
        .scalar()
        or 0
    )

    monthly_sales = total_revenue

    await send_monthly_sales_summary_email(
        current_user.email,
        total_revenue
    )

    return {
        "total_branches": total_branches,
        "active_employees": active_employees,
        "total_revenue": total_revenue,
        "monthly_sales": monthly_sales
    }


@router.get("/manager")
def manager_dashboard(
    db: Session = Depends(get_db),
    current_user=Depends(manager_required)
):

    total_orders = db.query(
        CustomerOrder
    ).count()

    employee_count = db.query(
        Employee
    ).count()

    inventory_status = db.query(
        Inventory
    ).count()

    return {
        "today_orders": total_orders,
        "employee_count": employee_count,
        "inventory_status": inventory_status
    }


@router.get("/employee")
def employee_dashboard(
    current_user=Depends(employee_required)
):

    return {
        "assigned_tasks": 0,
        "inventory_updates": 0,
        "orders_processed": 0
    }

@router.get("/branch-revenue")
def branch_revenue(
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    data = (
        db.query(
            Branch.branch_name,
            func.sum(
                CustomerOrder.total_amount
            ).label("revenue")
        )
        .join(
            CustomerOrder,
            CustomerOrder.branch_id == Branch.id
        )
        .group_by(
            Branch.branch_name
        )
        .all()
    )

    return [
        {
            "branch_name": row.branch_name,
            "revenue": float(
                row.revenue or 0
            )
        }
        for row in data
    ]


@router.get("/monthly-sales-trend")
def monthly_sales_trend(
    db: Session = Depends(get_db),
    current_user=Depends(owner_required)
):

    data = (
        db.query(
            func.month(
                CustomerOrder.created_at
            ).label("month"),
            func.sum(
                CustomerOrder.total_amount
            ).label("sales")
        )
        .group_by(
            func.month(
                CustomerOrder.created_at
            )
        )
        .all()
    )

    return [
        {
            "month": row.month,
            "sales": float(
                row.sales or 0
            )
        }
        for row in data
    ]