from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import auth, profile, documents, verify, schemes

app = FastAPI(title="SmartGov Assist API", description="Backend services for SmartGov Assist Hackathon Project")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Include Routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(profile.router, prefix="/api/profile", tags=["profile"])
app.include_router(documents.router, prefix="/api/documents", tags=["documents"])
app.include_router(verify.router, prefix="/api/verify", tags=["verification"])
app.include_router(schemes.router, prefix="/api/schemes", tags=["schemes"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the SmartGov Assist API. Visit /docs for Swagger UI."}
