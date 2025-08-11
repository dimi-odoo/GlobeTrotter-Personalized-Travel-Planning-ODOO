from pydantic import BaseModel
from typing import Optional

class ActivityBase(BaseModel):
    itinerary_id: int
    name: str
    description: Optional[str] = None
    type: Optional[str] = None
    duration_minutes: Optional[int] = None
    cost_amount: Optional[float] = None
    currency: Optional[str] = None
    location: Optional[str] = None
    time: Optional[str] = None
    image_url: Optional[str] = None
    notes: Optional[str] = None
    rating: Optional[float] = None
    reviews: Optional[int] = None

class ActivityCreate(ActivityBase):
    pass

class ActivityOut(ActivityBase):
    id: int

    class Config:
        from_attributes = True
        orm_mode = True
