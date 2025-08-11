from pydantic import BaseModel
from datetime import date
from typing import Optional

class TripBase(BaseModel):
    title: str
    description: Optional[str] = None
    start_date: date
    end_date: date
    destinations: Optional[str] = None
    estimated_budget: Optional[float] = None
    is_public: Optional[bool] = False
    cover_image: Optional[str] = None

class TripCreate(TripBase):
    pass

class TripOut(TripBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
