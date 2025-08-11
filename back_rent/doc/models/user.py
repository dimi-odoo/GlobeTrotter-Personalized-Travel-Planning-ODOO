from sqlalchemy import Column, Integer, String, Boolean
from doc.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(String(50), default="user")  # user, admin
    avatar = Column(String(1024), nullable=True)
    is_verified = Column(Boolean, default=False)
    otp = Column(String(20), nullable=True)
