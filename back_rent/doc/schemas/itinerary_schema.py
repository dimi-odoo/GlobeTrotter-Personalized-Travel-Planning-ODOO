from pydantic import BaseModel
from datetime import date
from typing import Optional

class ItineraryBase(BaseModel):
    trip_id: int
    date: date
    city: Optional[str] = None
    details: Optional[str] = None

class ItineraryCreate(ItineraryBase):
    pass

class ItineraryOut(ItineraryBase):
    id: int

    class Config:
        from_attributes = True
        orm_mode = True
