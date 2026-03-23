from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import uvicorn
from datetime import datetime
from typing import List, Optional
import json
import os

app = FastAPI(
    title="Portfolio API",
    description="Backend API for Portfolio Website",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
class StatusCheck(BaseModel):
    client_name: str
    timestamp: Optional[datetime] = None
    status: str = "healthy"

class ContactMessage(BaseModel):
    name: str
    email: str
    subject: str
    message: str

# In-memory storage (replace with database in production)
status_checks = []
contact_messages = []

@app.get("/")
async def root():
    """Root endpoint - API health check"""
    return {"message": "Portfolio API is running", "timestamp": datetime.now()}

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Portfolio Backend",
        "timestamp": datetime.now()
    }

@app.post("/api/status")
async def create_status_check(status: StatusCheck):
    """Create a new status check"""
    status.timestamp = datetime.now()
    status_checks.append(status.dict())
    return {"message": "Status check created", "data": status}

@app.get("/api/status")
async def get_status_checks():
    """Get all status checks"""
    return {"status_checks": status_checks}

@app.post("/api/contact")
async def submit_contact_form(message: ContactMessage):
    """Submit contact form"""
    contact_data = {
        **message.dict(),
        "timestamp": datetime.now(),
        "id": len(contact_messages) + 1
    }
    contact_messages.append(contact_data)
    return {"message": "Contact form submitted successfully", "id": contact_data["id"]}

@app.get("/api/contact")
async def get_contact_messages():
    """Get all contact messages (admin only)"""
    return {"messages": contact_messages}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)