from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import ForeignKey

from app.database import Base


class Inventory(Base):
    __tablename__ = "inventory"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    branch_id = Column(
        Integer,
        ForeignKey("branches.id"),
        nullable=False
    )

    item_name = Column(
        String(255),
        nullable=False
    )

    quantity = Column(
        Integer,
        default=0
    )

    minimum_stock = Column(
        Integer,
        default=10
    )