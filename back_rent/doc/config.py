from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MYSQL_DATABASE: str | None = None
    JWT_SECRET: str = "dev-secret-change-me"
    ACCESS_TOKEN_EXPIRE_HOURS: int = 24
    MYSQL_PUBLIC_URL: str | None = None
    MYSQL_ROOT_PASSWORD: str | None = None
    MYSQL_URL: str | None = None
    MYSQLDATABASE: str | None = None
    MYSQLHOST: str | None = None
    MYSQLPASSWORD: str | None = None
    MYSQLPORT: int | None = None
    MYSQLUSER: str | None = None
    CLOUDINARY_CLOUD_NAME: str | None = None
    CLOUDINARY_API_KEY: str | None = None
    CLOUDINARY_API_SECRET: str | None = None
    CLOUDINARY_URL: str | None = None
    ENVIRONMENT: str = "local"

    class Config:
        env_file = ".env"   # ✅ Load from .env
        env_file_encoding = "utf-8"
        extra = "ignore"    # ✅ Ignore extra fields

settings = Settings()
