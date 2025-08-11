from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from doc.database import get_db
from doc.models.activity import Activity
from doc.schemas.activity_schema import ActivityCreate, ActivityOut
from doc.utils.security import get_current_user

router = APIRouter(prefix="/activities", tags=["Activities"])

@router.post("/", response_model=ActivityOut)
def create_activity(activity: ActivityCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    new_activity = Activity(**activity.dict())
    db.add(new_activity)
    db.commit()
    db.refresh(new_activity)
    return new_activity

@router.get("/itinerary/{itinerary_id}", response_model=List[ActivityOut])
def get_activities(itinerary_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return db.query(Activity).filter(Activity.itinerary_id == itinerary_id).all()
