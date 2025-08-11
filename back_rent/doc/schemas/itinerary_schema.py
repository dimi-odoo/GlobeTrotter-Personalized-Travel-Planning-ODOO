from pydantic import BaseModel, field_validator
from datetime import date
from typing import Optional

class ItineraryBase(BaseModel):
    trip_id: int
    date: date
    city: Optional[str] = None
    details: Optional[str] = None

    @field_validator('date', mode='before')
    @classmethod
    def validate_date(cls, v):
        if isinstance(v, str):
            try:
                return date.fromisoformat(v)
            except ValueError:
                raise ValueError('Invalid date format. Use YYYY-MM-DD')
        return v

class ItineraryCreate(ItineraryBase):
    pass

class ItineraryUpdate(BaseModel):
    date: Optional[date] = None
    city: Optional[str] = None
    details: Optional[str] = None

    @field_validator('date', mode='before')
    @classmethod
    def validate_date(cls, v):
        if v is None:
            return v
        if isinstance(v, str):
            try:
                return date.fromisoformat(v)
            except ValueError:
                raise ValueError('Invalid date format. Use YYYY-MM-DD')
        return v

class ItineraryOut(ItineraryBase):
    id: int

    class Config:
        from_attributes = True
