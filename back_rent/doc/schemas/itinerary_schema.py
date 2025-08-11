from pydantic import BaseModel
from datetime import date

class ItineraryBase(BaseModel):
    trip_id: int
    date: date
    details: str

class ItineraryCreate(ItineraryBase):
    pass

class ItineraryOut(ItineraryBase):
    id: int

    class Config:
        from_attributes = True
