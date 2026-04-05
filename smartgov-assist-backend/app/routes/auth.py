from fastapi import APIRouter
from app.models.schemas import LoginRequest

router = APIRouter()

@router.post("/login")
def login(request: LoginRequest):
    # Mocking a successful login
    return {
        "status": "success",
        "user_id": "mock_user_123",
        "message": f"Successfully authenticated user with ID {request.id}"
    }

@router.post("/register")
def register(request: LoginRequest):
    return {
        "status": "success",
        "user_id": "mock_user_123",
        "message": "Registration successful"
    }
