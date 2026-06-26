from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import ForeignKey

from app.database import Base


class Branch(Base):
    __tablename__ = "branches"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    franchise_id = Column(
        Integer,
        ForeignKey("franchises.id"),
        nullable=False
    )

    branch_name = Column(
        String(255),
        nullable=False
    )

    address = Column(
        String(500),
        nullable=False
    )

    phone = Column(
        String(20),
        nullable=False
    )