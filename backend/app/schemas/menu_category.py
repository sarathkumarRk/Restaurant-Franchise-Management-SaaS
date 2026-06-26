from pydantic import BaseModel


class MenuCategoryCreate(BaseModel):
    branch_id: int
    name: str


class MenuCategoryResponse(BaseModel):
    id: int
    branch_id: int
    name: str

    class Config:
        from_attributes = True