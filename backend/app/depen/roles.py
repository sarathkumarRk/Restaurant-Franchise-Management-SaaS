from fastapi import Depends
from fastapi import HTTPException

from app.auth import get_current_user


def owner_required(
    current_user=Depends(get_current_user)
):
    if current_user.role != "owner":
        raise HTTPException(
            status_code=403,
            detail="Owner access required"
        )

    return current_user


def manager_required(
    current_user=Depends(get_current_user)
):
    if current_user.role != "manager":
        raise HTTPException(
            status_code=403,
            detail="Manager access required"
        )

    return current_user


def employee_required(
    current_user=Depends(get_current_user)
):
    if current_user.role != "employee":
        raise HTTPException(
            status_code=403,
            detail="Employee access required"
        )

    return current_user


def customer_required(
    current_user=Depends(get_current_user)
):
    if current_user.role != "customer":
        raise HTTPException(
            status_code=403,
            detail="Customer access required"
        )

    return current_user


def owner_or_manager_required(
    current_user=Depends(get_current_user)
):
    if current_user.role not in [
        "owner",
        "manager"
    ]:
        raise HTTPException(
            status_code=403,
            detail="Owner or Manager access required"
        )

    return current_user