from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.exc import SQLAlchemyError
from typing import Optional
from doc.database import get_db
from doc.models.user import User
from doc.utils.security import hash_password, verify_password
# from doc.utils.otp_handler import generate_otp
from doc.utils.cloudinary_handler import upload_avatar
from doc.utils.jwt_handler import create_access_token
from doc.config import settings
import traceback

router = APIRouter()

@router.post("/signup")
async def signup(
    full_name: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    role: str = Form("user"),
    db: Session = Depends(get_db)
):
    # Create admin user if it doesn't exist
    admin_user = db.query(User).filter(User.email == "admin@demo.com").first()
    if not admin_user:
        admin_user = User(
            full_name="Admin",
            email="admin@demo.com",
            password=hash_password("password123"),
            role="admin",
            is_verified=True
        )
        db.add(admin_user)
        db.commit()

    try:
        # Check if user exists
        if db.query(User).filter(User.email == email).first():
            raise HTTPException(status_code=400, detail="Email already exists")

        # Upload avatar if provided and cloudinary configured
        avatar_url = None
        # ... (rest of the function remains the same)


        # Hash password & (OTP disabled)
        hashed_pw = hash_password(password)
        # otp = generate_otp()

<<<<<<< HEAD
        # In local/dev, auto-verify to simplify workflow
        is_verified = settings.ENVIRONMENT.lower() == "local"

        # Create new user
=======
        # Create new user (mark verified, no OTP)
>>>>>>> d7cfa9d205545a9d0de8fe830dfa70171adf79db
        user = User(
            full_name=full_name,
            email=email,
            password=hashed_pw,
            role=role,
            avatar=avatar_url,
<<<<<<< HEAD
            is_verified=is_verified,
            otp=None if is_verified else otp
=======
            is_verified=True,
            otp=None
>>>>>>> d7cfa9d205545a9d0de8fe830dfa70171adf79db
        )

        db.add(user)
        db.commit()
        db.refresh(user)

        return {
            "message": "User created successfully",
            "user_id": user.id,
<<<<<<< HEAD
            "avatar_url": avatar_url,
            "otp": None if is_verified else otp
=======
            "avatar_url": avatar_url
            # , "otp": otp  # OTP disabled
>>>>>>> d7cfa9d205545a9d0de8fe830dfa70171adf79db
        }

    except HTTPException:
        raise
    except SQLAlchemyError as e:
        db.rollback()
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
    except Exception as e:
        db.rollback()
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Unexpected error: {str(e)}")


# @router.post("/verify-otp")
# def verify_otp(
#     email: str = Form(...),
#     otp: str = Form(...),
#     db: Session = Depends(get_db)
# ):
#     user = db.query(User).filter(User.email == email).first()
#     if not user:
#         raise HTTPException(status_code=404, detail="User not found")
#     if user.otp != otp:
#         raise HTTPException(status_code=400, detail="Invalid OTP")
#
#     user.is_verified = True
#     user.otp = None
#     db.commit()
#
#     return {"message": "Account verified successfully"}


@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    try:
        user = db.query(User).filter(User.email == form_data.username).first()

        if not user or not verify_password(form_data.password, user.password):
            raise HTTPException(status_code=401, detail="Invalid credentials")
<<<<<<< HEAD

        # In local/dev, skip verification enforcement
        if not user.is_verified and settings.ENVIRONMENT.lower() != "local":
            raise HTTPException(status_code=403, detail="Account not verified")
=======
        # if not user.is_verified:
        #     raise HTTPException(status_code=403, detail="Account not verified")
>>>>>>> d7cfa9d205545a9d0de8fe830dfa70171adf79db

        token = create_access_token({"email": user.email, "role": user.role})

        return {"access_token": token, "token_type": "bearer"}

    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Login error: {str(e)}")
