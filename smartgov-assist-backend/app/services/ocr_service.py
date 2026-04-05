import random
import hashlib

def simulate_ocr_error(text: str, user_id: str) -> str:
    if not text:
        return ""
    # Seed based on user_id and text to make it deterministic but variable
    seed_str = f"{user_id}_{text}"
    seed_val = int(hashlib.md5(seed_str.encode()).hexdigest()[:8], 16)
    r = random.Random(seed_val)
    
    # 30% chance to introduce an OCR error
    if r.random() > 0.3:
        return text
        
    chars = list(text)
    # Pick a random character to modify
    idx = r.randint(0, len(chars) - 1)
    ocr_mistakes = {
        'O': '0', '0': 'O',
        'I': '1', '1': 'I', 'l': '1',
        'S': '5', '5': 'S',
        'Z': '2', '2': 'Z',
        'B': '8', '8': 'B',
        'A': '4', 'G': '6'
    }
    
    char = chars[idx]
    if char in ocr_mistakes:
        chars[idx] = ocr_mistakes[char]
    else:
        # Just random capitalization mistake
        chars[idx] = chars[idx].upper() if chars[idx].islower() else chars[idx].lower()
        
    return "".join(chars)

def mock_extract_document_data(user_id: str, user_profile: dict):
    """
    Simulates OCR data extraction from uploaded documents.
    In a real system, this would call an OCR API (e.g., AWS Textract, Google Cloud Vision)
    """
    name = user_profile.get("name", "") or ""
    dob = user_profile.get("dob", "") or ""
    address = user_profile.get("address", "") or ""
    
    return {
        "name": simulate_ocr_error(name, user_id),
        "dob": simulate_ocr_error(dob, user_id),
        "address": simulate_ocr_error(address, user_id),
        # Deterministically generate random aadhaar and PAN for visual flair based on user_id
        "aadhaar_number": f"{random.Random(user_id).randint(1000, 9999)} XXXX {random.Random(user_id).randint(1000, 9999)}",
        "pan_number": "ABCDE" + str(random.Random(user_id).randint(1000, 9999)) + "Z"
    }
