from sqlalchemy import Boolean, Column, Integer, String, Enum
from .database import Base
import enum

class Role(str, enum.Enum):
    gm = "gm"
    player = "player"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(Enum(Role))
