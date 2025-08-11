from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from doc.database import get_db
from doc.models.itinerary import Itinerary
from doc.schemas.itinerary_schema import ItineraryCreate, ItineraryOut
from doc.utils.security import get_current_user

router = APIRouter(prefix="/itineraries", tags=["Itineraries"])

@router.post("/", response_model=ItineraryOut)
def create_itinerary(itinerary: ItineraryCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    new_itinerary = Itinerary(**itinerary.dict())
    db.add(new_itinerary)
    db.commit()
    db.refresh(new_itinerary)
    return new_itinerary

@router.get("/trip/{trip_id}", response_model=List[ItineraryOut])
def get_itineraries(trip_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return db.query(Itinerary).filter(Itinerary.trip_id == trip_id).all()
