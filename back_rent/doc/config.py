from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MYSQL_DATABASE: str
    JWT_SECRET: str
    ACCESS_TOKEN_EXPIRE_HOURS: int
    MYSQL_PUBLIC_URL: str
    MYSQL_ROOT_PASSWORD: str
    MYSQL_URL: str
    MYSQLDATABASE: str
    MYSQLHOST: str
    MYSQLPASSWORD: str
    MYSQLPORT: int
    MYSQLUSER: str
    CLOUDINARY_CLOUD_NAME: str
    CLOUDINARY_API_KEY: str
    CLOUDINARY_API_SECRET: str
    CLOUDINARY_URL: str
    ENVIRONMENT: str = "local"

    class Config:
        env_file = ".env"   # ✅ Load from .env
        env_file_encoding = "utf-8"
        extra = "ignore"    # ✅ Ignore extra fields

settings = Settings()
