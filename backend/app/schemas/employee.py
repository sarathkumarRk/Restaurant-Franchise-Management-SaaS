from pydantic import BaseModel


class EmployeeCreate(BaseModel):
    branch_id: int
    user_id: int
    designation: str
    salary: float


class EmployeeResponse(BaseModel):
    id: int
    branch_id: int
    user_id: int
    designation: str
    salary: float

    class Config:
        from_attributes = True