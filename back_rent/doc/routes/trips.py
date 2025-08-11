from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from doc.database import get_db
from doc.models.trip import Trip
from doc.schemas.trip_schema import TripCreate, TripUpdate, TripOut
from doc.utils.security import get_current_user

router = APIRouter(prefix="/trips", tags=["Trips"])

@router.post("/", response_model=TripOut)
def create_trip(trip: TripCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    try:
        # Validate dates
        if trip.start_date >= trip.end_date:
            raise HTTPException(status_code=400, detail="End date must be after start date")
        
        new_trip = Trip(**trip.dict(), user_id=current_user.id)
        db.add(new_trip)
        db.commit()
        db.refresh(new_trip)
        return new_trip
    except HTTPException:
        raise
    except Exception as e:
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

@router.put("/{trip_id}", response_model=TripOut)
def update_trip(trip_id: int, trip_update: TripUpdate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    trip = db.query(Trip).filter(Trip.id == trip_id, Trip.user_id == current_user.id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    
    # Update trip fields (only non-None values)
    update_data = trip_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(trip, field, value)
    
    db.commit()
    db.refresh(trip)
    return trip

@router.delete("/{trip_id}")
def delete_trip(trip_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    trip = db.query(Trip).filter(Trip.id == trip_id, Trip.user_id == current_user.id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    
    db.delete(trip)
    db.commit()
    return {"message": "Trip deleted successfully"}
