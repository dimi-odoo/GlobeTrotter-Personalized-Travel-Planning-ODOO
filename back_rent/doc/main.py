from fastapi import FastAPI
from doc.routes import auth, trips, itineraries, cities, activities, budgets
from doc.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="GlobeTrotter API")

app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(trips.router, prefix="/trips", tags=["Trips"])
app.include_router(itineraries.router, prefix="/itineraries", tags=["Itineraries"])
app.include_router(cities.router, prefix="/cities", tags=["Cities"])
app.include_router(activities.router, prefix="/activities", tags=["Activities"])
app.include_router(budgets.router, prefix="/budgets", tags=["Budgets"])
