from sqlalchemy import Column, Integer, String, ForeignKey, Float
from sqlalchemy.orm import relationship
from doc.database import Base

class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    itinerary_id = Column(Integer, ForeignKey("itineraries.id"), nullable=False)
    name = Column(String(255), nullable=False)
    description = Column(String(1000), nullable=True)

<<<<<<< Current (Your changes)
=======
    type = Column(String(100), nullable=True)
    duration_minutes = Column(Integer, nullable=True)
    cost_amount = Column(Float, nullable=True)
    currency = Column(String(10), nullable=True)
    location = Column(String(255), nullable=True)
    time = Column(String(50), nullable=True)
    image_url = Column(String(1024), nullable=True)
    notes = Column(String(1000), nullable=True)
    rating = Column(Float, nullable=True)
    reviews = Column(Integer, nullable=True)

>>>>>>> Incoming (Background Agent changes)
    itinerary = relationship("Itinerary", backref="activities")
