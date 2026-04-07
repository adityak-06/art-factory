from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models
from pydantic import BaseModel
from fastapi import HTTPException
import requests
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SECRET_KEY = "6LfuGKssAAAAAPg1YU2n4wbXnnjMqSQ7HFhMs-Y2"

# ✅ Pydantic Model
class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    phone: str

# ✅ DB Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def verify_captcha(token):
    url = "https://www.google.com/recaptcha/api/siteverify"
    
    data = {
        "secret": SECRET_KEY,
        "response": token
    }

    response = requests.post(url, data=data)
    result = response.json()

    return result.get("success", False)

# ✅ SIGNUP API
@app.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    
    # Check if user already exists
    existing_user = db.query(models.User).filter(models.User.email == user.email).first()
    if existing_user:
        return {"error": "Email already registered"}

    new_user = models.User(
        name=user.name,
        email=user.email,
        password=user.password,
        phone=user.phone
    )

    db.add(new_user)
    db.commit()

    return {"message": "User created successfully"}



class UserLogin(BaseModel):
    email: str
    password: str
    captcha: str   # ✅ ADD THIS

@app.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(
        models.User.email == user.email
    ).first()

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    if db_user.password != user.password:
        raise HTTPException(status_code=401, detail="Invalid password")

    return {
        "message": "Login successful",
        "user": {
            "name": db_user.name,
            "email": db_user.email,
            "phone": db_user.phone
        }
    }