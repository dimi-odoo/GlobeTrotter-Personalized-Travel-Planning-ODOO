from pydantic import BaseModel
from datetime import date

class TripBase(BaseModel):
    name: str
    start_date: date
    end_date: date

class TripCreate(TripBase):
    pass

class TripOut(TripBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
