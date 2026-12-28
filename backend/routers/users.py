from fastapi import APIRouter
from sqlmodel import Session, select, SQLModel

from models import Users
from database import engine
from routers.auth import hash_password, verify_password, create_access_token


router = APIRouter(prefix="/users", tags=["users"])


class UserCreate(SQLModel):
    name: str
    email: str
    password: str


class UserLogin(SQLModel):
    email: str
    password: str


@router.post("/")
async def register(user: UserCreate):
    with Session(engine) as session:

        statement = select(Users).where(Users.email == user.email)
        existing_user = session.exec(statement).first()

        if existing_user:
            return {
                "status": "failed",
                "message": "Email already registered"
            }

        new_user = Users(
            name=user.name,
            email=user.email,
            password=hash_password(user.password)
        )

        session.add(new_user)
        session.commit()
        session.refresh(new_user)

        return {
            "status": "success",
            "message": "Registration successful",
            "data": {
                "id": new_user.id,
                "name": new_user.name,
                "email": new_user.email
            }
        }


@router.post("/login")
async def login(user: UserLogin):
    with Session(engine) as session:

        statement = select(Users).where(Users.email == user.email)
        result = session.exec(statement).first()

        if result is None:
            return {
                "status": "failed",
                "message": "Invalid email or password"
            }

        if not verify_password(user.password, result.password):
            return {
                "status": "failed",
                "message": "Invalid email or password"
            }

        token = create_access_token({"sub": str(result.id)})

        return {
            "status": "success",
            "access_token": token,
            "token_type": "bearer",
            "data": {
                "id": result.id,
                "name": result.name,
                "email": result.email
            }
        }