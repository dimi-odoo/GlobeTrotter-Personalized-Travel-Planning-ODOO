from pydantic import BaseModel

class ActivityBase(BaseModel):
    itinerary_id: int
    name: str
    description: str

class ActivityCreate(ActivityBase):
    pass

class ActivityOut(ActivityBase):
    id: int

    class Config:
        from_attributes = True
