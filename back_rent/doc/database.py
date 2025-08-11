from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from doc.config import settings
import os

# Get the correct database URL based on environment
if os.getenv("ENVIRONMENT", "local") == "local":
    DATABASE_URL = settings.MYSQL_PUBLIC_URL
else:
    DATABASE_URL = settings.MYSQL_URL

# Force SQLAlchemy to use pymysql driver
if DATABASE_URL.startswith("mysql://"):
    DATABASE_URL = DATABASE_URL.replace("mysql://", "mysql+pymysql://", 1)

# Create engine
engine = create_engine(DATABASE_URL, pool_pre_ping=True)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for models
Base = declarative_base()

# Dependency for getting DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Import models here if you want create_all to work
# from doc import models

# Create tables if they don't exist
Base.metadata.create_all(bind=engine, checkfirst=True)
