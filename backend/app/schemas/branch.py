from pydantic import BaseModel


class BranchCreate(BaseModel):
    franchise_id: int
    branch_name: str
    address: str
    phone: str


class BranchResponse(BaseModel):
    id: int
    franchise_id: int
    branch_name: str
    address: str
    phone: str

    class Config:
        from_attributes = True