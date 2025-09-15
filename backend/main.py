from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import os
from datetime import datetime, timedelta
import jwt
import bcrypt
import sqlite3
import json
from pathlib import Path

# Initialize FastAPI app
app = FastAPI(
    title="Krishi Sakhi API",
    description="AI-Powered Personal Farming Assistant API",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()
SECRET_KEY = "your-secret-key-here"  # In production, use environment variable
ALGORITHM = "HS256"

# Database setup
DATABASE_URL = "sqlite:///./krishi_sakhi.db"

# Pydantic models
class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    phone: str
    location: str
    farm_size: float
    primary_crop: str
    soil_type: str
    irrigation_type: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: str
    location: str
    farm_size: float
    primary_crop: str
    soil_type: str
    irrigation_type: str
    created_at: datetime

class ActivityCreate(BaseModel):
    type: str
    description: str
    date: str
    time: str
    location: str
    duration: str
    notes: Optional[str] = None

class ActivityResponse(BaseModel):
    id: int
    user_id: int
    type: str
    description: str
    date: str
    time: str
    location: str
    duration: str
    notes: Optional[str]
    points: int
    status: str
    created_at: datetime

class ChatMessage(BaseModel):
    message: str
    user_id: int

class ChatResponse(BaseModel):
    response: str
    is_malayalam: bool
    confidence: float

class CropScanRequest(BaseModel):
    image_data: str  # Base64 encoded image
    user_id: int

class CropScanResponse(BaseModel):
    crop_type: str
    disease: str
    confidence: float
    severity: str
    description: str
    symptoms: List[str]
    treatment: List[str]
    prevention: List[str]
    urgency: str

# Database functions
def get_db_connection():
    conn = sqlite3.connect("krishi_sakhi.db")
    conn.row_factory = sqlite3.Row
    return conn

def init_database():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Create users table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            phone TEXT NOT NULL,
            location TEXT NOT NULL,
            farm_size REAL NOT NULL,
            primary_crop TEXT NOT NULL,
            soil_type TEXT NOT NULL,
            irrigation_type TEXT NOT NULL,
            points INTEGER DEFAULT 0,
            level TEXT DEFAULT 'Beginner',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    
    # Create activities table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS activities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            type TEXT NOT NULL,
            description TEXT NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            location TEXT NOT NULL,
            duration TEXT,
            notes TEXT,
            points INTEGER DEFAULT 0,
            status TEXT DEFAULT 'completed',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)
    
    # Create chat_history table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS chat_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            message TEXT NOT NULL,
            response TEXT NOT NULL,
            is_malayalam BOOLEAN DEFAULT TRUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)
    
    # Create crop_scans table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS crop_scans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            image_path TEXT NOT NULL,
            crop_type TEXT NOT NULL,
            disease TEXT NOT NULL,
            confidence REAL NOT NULL,
            severity TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    """)
    
    conn.commit()
    conn.close()

# Authentication functions
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(days=7)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: int = payload.get("sub")
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return user_id
    except jwt.PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

def get_current_user(user_id: int = Depends(verify_token)):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
    user = cursor.fetchone()
    conn.close()
    
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return dict(user)

# AI Functions (Mock implementations - replace with actual AI models)
def generate_chat_response(message: str, user_id: int) -> ChatResponse:
    """Generate AI response for chat messages"""
    # This is a mock implementation
    # In production, integrate with actual AI models like GPT or local models
    
    message_lower = message.lower()
    
    # Simple rule-based responses in English
    if any(word in message_lower for word in ['crop']):
        response = "Your crop health looks good. What crop are you currently growing?"
    elif any(word in message_lower for word in ['water', 'irrigation']):
        response = "You don't need to water today. The soil is still moist. Check again tomorrow morning."
    elif any(word in message_lower for word in ['fertilizer']):
        response = "You can apply organic fertilizer this week. However, there's a chance of rain, so apply after the rain."
    elif any(word in message_lower for word in ['pest']):
        response = "You can use neem oil for pest control. Spray early morning between 6-8 AM."
    elif any(word in message_lower for word in ['weather']):
        response = "Today is partly cloudy. There's a 30% chance of rain. You can continue with farming activities."
    else:
        response = "Thank you for your question. I'm searching my knowledge database for more information. Please wait a moment."
    
    return ChatResponse(
        response=response,
        is_malayalam=False,
        confidence=0.85
    )

def analyze_crop_image(image_data: str) -> CropScanResponse:
    """Analyze crop image for disease detection"""
    # This is a mock implementation
    # In production, integrate with actual computer vision models
    
    # Mock analysis results
    diseases = [
        {
            "crop_type": "Rice",
            "disease": "Brown Spot Disease",
            "confidence": 0.87,
            "severity": "Moderate",
            "description": "Brown spot is a fungal disease that affects rice plants. It appears as small, dark brown spots on leaves.",
            "symptoms": [
                "Small brown spots on leaves",
                "Spots may have yellow halos",
                "Leaves may turn yellow and die",
                "Reduced grain quality"
            ],
            "treatment": [
                "Apply copper-based fungicide",
                "Improve field drainage",
                "Use resistant varieties",
                "Practice crop rotation"
            ],
            "prevention": [
                "Maintain proper field hygiene",
                "Avoid excessive nitrogen fertilization",
                "Ensure good air circulation",
                "Monitor regularly for early signs"
            ],
            "urgency": "medium"
        },
        {
            "crop_type": "Coconut",
            "disease": "Healthy",
            "confidence": 0.92,
            "severity": "None",
            "description": "Your coconut tree appears to be healthy with no visible signs of disease.",
            "symptoms": [],
            "treatment": [],
            "prevention": [
                "Continue regular watering",
                "Apply organic fertilizers",
                "Monitor for pest attacks",
                "Maintain proper pruning"
            ],
            "urgency": "low"
        }
    ]
    
    # Return a random result for demo
    import random
    result = random.choice(diseases)
    
    return CropScanResponse(**result)

def calculate_activity_points(activity_type: str) -> int:
    """Calculate points for different activity types"""
    points_map = {
        'Irrigation': 50,
        'Fertilizer': 75,
        'Pest Control': 100,
        'Harvesting': 150,
        'Planting': 80,
        'Pruning': 60
    }
    return points_map.get(activity_type, 50)

# API Routes
@app.on_event("startup")
async def startup_event():
    init_database()

@app.get("/")
async def root():
    return {"message": "Krishi Sakhi API is running!"}

@app.post("/api/auth/register", response_model=dict)
async def register(user: UserCreate):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Check if user already exists
    cursor.execute("SELECT id FROM users WHERE email = ?", (user.email,))
    if cursor.fetchone():
        conn.close()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash password
    password_hash = hash_password(user.password)
    
    # Insert user
    cursor.execute("""
        INSERT INTO users (name, email, password_hash, phone, location, farm_size, 
                          primary_crop, soil_type, irrigation_type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        user.name, user.email, password_hash, user.phone, user.location,
        user.farm_size, user.primary_crop, user.soil_type, user.irrigation_type
    ))
    
    user_id = cursor.lastrowid
    conn.commit()
    conn.close()
    
    # Create access token
    access_token = create_access_token(data={"sub": str(user_id)})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "name": user.name,
            "email": user.email,
            "phone": user.phone,
            "location": user.location,
            "farm_size": user.farm_size,
            "primary_crop": user.primary_crop,
            "soil_type": user.soil_type,
            "irrigation_type": user.irrigation_type
        }
    }

@app.post("/api/auth/login", response_model=dict)
async def login(user: UserLogin):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Find user
    cursor.execute("SELECT * FROM users WHERE email = ?", (user.email,))
    db_user = cursor.fetchone()
    conn.close()
    
    if not db_user or not verify_password(user.password, db_user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": str(db_user["id"])})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": db_user["id"],
            "name": db_user["name"],
            "email": db_user["email"],
            "phone": db_user["phone"],
            "location": db_user["location"],
            "farm_size": db_user["farm_size"],
            "primary_crop": db_user["primary_crop"],
            "soil_type": db_user["soil_type"],
            "irrigation_type": db_user["irrigation_type"]
        }
    }

@app.get("/api/auth/verify")
async def verify_token_endpoint(current_user: dict = Depends(get_current_user)):
    return {"user": current_user}

@app.post("/api/chat", response_model=ChatResponse)
async def chat(message: ChatMessage, current_user: dict = Depends(get_current_user)):
    # Generate AI response
    response = generate_chat_response(message.message, message.user_id)
    
    # Save to chat history
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO chat_history (user_id, message, response, is_malayalam)
        VALUES (?, ?, ?, ?)
    """, (message.user_id, message.message, response.response, response.is_malayalam))
    conn.commit()
    conn.close()
    
    return response

@app.post("/api/activities", response_model=ActivityResponse)
async def create_activity(activity: ActivityCreate, current_user: dict = Depends(get_current_user)):
    # Calculate points
    points = calculate_activity_points(activity.type)
    
    # Save activity
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO activities (user_id, type, description, date, time, location, duration, notes, points)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        current_user["id"], activity.type, activity.description, activity.date,
        activity.time, activity.location, activity.duration, activity.notes, points
    ))
    
    activity_id = cursor.lastrowid
    
    # Update user points
    cursor.execute("UPDATE users SET points = points + ? WHERE id = ?", (points, current_user["id"]))
    
    conn.commit()
    conn.close()
    
    return ActivityResponse(
        id=activity_id,
        user_id=current_user["id"],
        type=activity.type,
        description=activity.description,
        date=activity.date,
        time=activity.time,
        location=activity.location,
        duration=activity.duration,
        notes=activity.notes,
        points=points,
        status="completed",
        created_at=datetime.now()
    )

@app.get("/api/activities", response_model=List[ActivityResponse])
async def get_activities(current_user: dict = Depends(get_current_user)):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT * FROM activities WHERE user_id = ? ORDER BY created_at DESC
    """, (current_user["id"],))
    
    activities = []
    for row in cursor.fetchall():
        activities.append(ActivityResponse(
            id=row["id"],
            user_id=row["user_id"],
            type=row["type"],
            description=row["description"],
            date=row["date"],
            time=row["time"],
            location=row["location"],
            duration=row["duration"],
            notes=row["notes"],
            points=row["points"],
            status=row["status"],
            created_at=datetime.fromisoformat(row["created_at"])
        ))
    
    conn.close()
    return activities

@app.post("/api/crop-scan", response_model=CropScanResponse)
async def scan_crop(request: CropScanRequest, current_user: dict = Depends(get_current_user)):
    # Analyze the image
    result = analyze_crop_image(request.image_data)
    
    # Save scan result
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO crop_scans (user_id, image_path, crop_type, disease, confidence, severity)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        current_user["id"], "temp_image_path", result.crop_type, result.disease,
        result.confidence, result.severity
    ))
    conn.commit()
    conn.close()
    
    return result

@app.get("/api/dashboard/stats")
async def get_dashboard_stats(current_user: dict = Depends(get_current_user)):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Get activity count
    cursor.execute("SELECT COUNT(*) as count FROM activities WHERE user_id = ?", (current_user["id"],))
    activity_count = cursor.fetchone()["count"]
    
    # Get completed activities
    cursor.execute("SELECT COUNT(*) as count FROM activities WHERE user_id = ? AND status = 'completed'", (current_user["id"],))
    completed_count = cursor.fetchone()["count"]
    
    # Get user points
    cursor.execute("SELECT points FROM users WHERE id = ?", (current_user["id"],))
    points = cursor.fetchone()["points"]
    
    conn.close()
    
    return {
        "total_activities": activity_count,
        "completed_tasks": completed_count,
        "points": points,
        "level": "Expert Farmer",
        "crop_health": 85
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
