from pydantic import BaseModel


class MenuItemCreate(BaseModel):
    category_id: int
    name: str
    description: str
    price: float
    image_url: str | None = None


class MenuItemResponse(BaseModel):
    id: int
    category_id: int
    name: str
    description: str
    price: float
    image_url: str | None
    is_available: bool

    class Config:
        from_attributes = True