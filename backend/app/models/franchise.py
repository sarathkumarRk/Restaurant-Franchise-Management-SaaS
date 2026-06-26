from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey

from datetime import datetime

from app.database import Base


class Franchise(Base):
    __tablename__ = "franchises"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    owner_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    franchise_name = Column(
        String(255),
        nullable=False
    )

    subscription_plan = Column(
        String(50),
        default="basic"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )