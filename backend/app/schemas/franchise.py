from pydantic import BaseModel
from datetime import datetime


class FranchiseCreate(BaseModel):
    franchise_name: str
    subscription_plan: str = "basic"


class FranchiseResponse(BaseModel):
    id: int
    owner_id: int
    franchise_name: str
    subscription_plan: str
    created_at: datetime

    class Config:
        from_attributes = True