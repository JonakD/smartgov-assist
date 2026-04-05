def calculate_match(input_val: str, extracted_val: str) -> dict:
    if not input_val or not extracted_val:
        return {"match": 0, "text": "N/A", "status": "error"}
        
    i = input_val.lower().strip()
    e = extracted_val.lower().strip()
    
    if i == e:
        return {"match": 100, "text": extracted_val, "status": "success"}
    
    if i in e or e in i:
        return {"match": 80, "text": extracted_val, "status": "warning"}
        
    return {"match": 45, "text": extracted_val, "status": "error"}

def compute_fraud_risk(user_profile: dict, ocr_data: dict) -> dict:
    name_match = calculate_match(user_profile.get("name"), ocr_data.get("name"))
    dob_match = calculate_match(user_profile.get("dob"), ocr_data.get("dob"))
    address_match = calculate_match(user_profile.get("address"), ocr_data.get("address"))
    
    overall_match = round((name_match["match"] + dob_match["match"] + address_match["match"]) / 3)
    
    fraud_risk = "Low"
    if overall_match < 60:
        fraud_risk = "High"
    elif overall_match < 85:
        fraud_risk = "Medium"
        
    verification_passed = overall_match >= 75
    
    return {
        "overall_match": overall_match,
        "fraud_risk": fraud_risk,
        "verification_passed": verification_passed,
        "details": {
            "name": name_match,
            "dob": dob_match,
            "address": address_match
        }
    }
