from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from doc.database import get_db
from doc.models.trip import Trip
from doc.schemas.trip_schema import TripCreate, TripOut
from doc.utils.security import get_current_user

router = APIRouter(prefix="/trips", tags=["Trips"])

@router.post("/", response_model=TripOut)
def create_trip(trip: TripCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    print(f"Creating trip with data: {trip.dict()}")
    print(f"Current user ID: {current_user.id}")
    
    try:
        new_trip = Trip(**trip.dict(), user_id=current_user.id)
        db.add(new_trip)
        db.commit()
        db.refresh(new_trip)
        print(f"Trip created successfully with ID: {new_trip.id}")
        return new_trip
    except Exception as e:
        print(f"Error creating trip: {str(e)}")
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to create trip: {str(e)}")

@router.get("/", response_model=List[TripOut])
def get_trips(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return db.query(Trip).filter(Trip.user_id == current_user.id).all()

@router.get("/{trip_id}", response_model=TripOut)
def get_trip(trip_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    trip = db.query(Trip).filter(Trip.id == trip_id, Trip.user_id == current_user.id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return trip
