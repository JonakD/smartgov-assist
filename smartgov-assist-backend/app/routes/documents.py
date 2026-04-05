from fastapi import APIRouter, UploadFile, File

router = APIRouter()

@router.post("/upload/{doc_type}")
async def upload_document(doc_type: str, file: UploadFile = File(...)):
    # Mock file upload process
    return {
        "status": "success",
        "message": f"{doc_type} document uploaded successfully",
        "filename": file.filename,
        "content_type": file.content_type
    }
