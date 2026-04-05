from pydantic import BaseModel
from typing import Optional, List

class UserProfile(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None
    dob: Optional[str] = None
    caste: Optional[str] = None
    address: Optional[str] = None
    income: Optional[float] = None
    occupation: Optional[str] = None

class VerificationRequest(BaseModel):
    user_id: str
    user_profile: UserProfile

class LoginRequest(BaseModel):
    id: str
    password: str

class SchemeCriteria(BaseModel):
    occupation: Optional[List[str]] = None
    incomeLimit: Optional[float] = None
    ageMin: Optional[int] = None
    ageMax: Optional[int] = None
    
class Scheme(BaseModel):
    id: int
    name: str
    category: str
    benefits: str
    description: str
    criteria: SchemeCriteria
