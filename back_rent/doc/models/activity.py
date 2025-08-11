from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from doc.database import Base

class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    itinerary_id = Column(Integer, ForeignKey("itineraries.id"), nullable=False)
    name = Column(String(255), nullable=False)
    description = Column(String(500), nullable=True)

    itinerary = relationship("Itinerary", backref="activities")
