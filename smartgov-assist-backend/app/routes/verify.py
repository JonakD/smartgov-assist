from fastapi import APIRouter
from app.models.schemas import VerificationRequest
from app.services.ocr_service import mock_extract_document_data
from app.services.fraud_service import compute_fraud_risk

router = APIRouter()

@router.post("/")
def run_verification(request: VerificationRequest):
    # 1. Simulate OCR extraction
    user_profile_dict = request.user_profile.model_dump()
    ocr_data = mock_extract_document_data(request.user_id, user_profile_dict)
    
    # 2. Run fraud detection / matching
    verification_results = compute_fraud_risk(user_profile_dict, ocr_data)
    
    return {
        "status": "success",
        "ocr_data": ocr_data,
        "verification_results": verification_results
    }
