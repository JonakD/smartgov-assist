from fastapi import APIRouter
from app.models.schemas import UserProfile

router = APIRouter()

# In-memory mock DB
profiles_db = {}

@router.post("/{user_id}")
def save_profile(user_id: str, profile: UserProfile):
    profiles_db[user_id] = profile.model_dump()
    return {"status": "success", "message": "Profile saved", "data": profiles_db[user_id]}

@router.get("/{user_id}")
def get_profile(user_id: str):
    if user_id in profiles_db:
        return {"status": "success", "data": profiles_db[user_id]}
    return {"status": "error", "message": "Profile not found"}
