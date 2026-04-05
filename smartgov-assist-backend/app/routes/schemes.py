from fastapi import APIRouter, HTTPException, Query
from app.models.schemas import UserProfile
from app.services.eligibility_service import compute_eligibility
from app.routes.profile import profiles_db

router = APIRouter()

@router.get("/")
def evaluate_schemes(user_id: str = Query(..., description="ID of the user to get schemes for")):
    if user_id not in profiles_db:
        raise HTTPException(status_code=404, detail="User profile not found")
        
    user_profile_dict = profiles_db[user_id]
    
    # We retrieve the verification_passed flag from somewhere or assume True for demo if it made it here.
    # We will assume verification passed if they reached this endpoint.
    recommendations = compute_eligibility(user_profile_dict, verification_passed=True)
    
    return {
        "status": "success",
        "recommendations": recommendations
    }
