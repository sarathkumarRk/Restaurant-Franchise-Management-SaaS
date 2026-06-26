from pydantic import BaseModel


class InventoryCreate(BaseModel):
    branch_id: int
    item_name: str
    quantity: int
    minimum_stock: int


class InventoryResponse(BaseModel):
    id: int
    branch_id: int
    item_name: str
    quantity: int
    minimum_stock: int

    class Config:
        from_attributes = True