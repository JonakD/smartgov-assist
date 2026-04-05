from typing import List, Dict

MOCK_SCHEMES = [
    {
        "id": 1,
        "name": "Kisan Samman Nidhi",
        "category": "Agriculture",
        "criteria": {"occupation": ["Farmer"], "incomeLimit": 500000},
        "benefits": "₹6000 per year minimum income support",
        "description": "Financial support for small and marginal farmers"
    },
    {
        "id": 2,
        "name": "Awas Yojana",
        "category": "Housing",
        "criteria": {"incomeLimit": 300000},
        "benefits": "Subsidy on home loan interest",
        "description": "Affordable housing scheme for economically weaker sections"
    },
    {
        "id": 3,
        "name": "Skill Development Scheme",
        "category": "Education/Employment",
        "criteria": {"ageMin": 18, "ageMax": 35, "occupation": ["Student", "Unemployed"]},
        "benefits": "Free technical training and placement support",
        "description": "Empowering youth with industry-relevant skills"
    }
]

def compute_eligibility(user_profile: dict, verification_passed: bool) -> List[Dict]:
    results = []
    
    for scheme in MOCK_SCHEMES:
        score = 100
        reasons = []
        rejections = []
        is_eligible = True
        criteria = scheme["criteria"]
        
        # Check Occupation
        req_occ = criteria.get("occupation")
        if req_occ:
            user_occ = user_profile.get("occupation")
            if user_occ not in req_occ:
                score -= 30
                is_eligible = False
                rejections.append(f"Requires occupation: {' or '.join(req_occ)}")
            else:
                reasons.append(f"Occupation matches: {user_occ}")
                
        # Check Income
        inc_limit = criteria.get("incomeLimit")
        if inc_limit:
            u_inc = user_profile.get("income", 0)
            if u_inc is None: u_inc = 0
            if float(u_inc) > inc_limit:
                score -= 40
                is_eligible = False
                rejections.append(f"Income exceeds limit of ₹{inc_limit}")
            else:
                reasons.append(f"Income under limit of ₹{inc_limit}")
                
        # Check Age
        age_min = criteria.get("ageMin")
        age_max = criteria.get("ageMax")
        if age_min and age_max:
            u_age = user_profile.get("age", 0)
            if u_age is None: u_age = 0
            if int(u_age) < age_min or int(u_age) > age_max:
                score -= 30
                is_eligible = False
                rejections.append(f"Age not in range {age_min}-{age_max}")
            else:
                reasons.append(f"Age in valid range ({u_age} years)")
                
        # Verification Baseline
        if not verification_passed:
            score -= 20
            is_eligible = False
            rejections.append("Document verification was not fully passed")
            
        results.append({
            "scheme": scheme,
            "evaluation": {
                "percentage": max(0, score),
                "is_eligible": is_eligible,
                "reasons": reasons,
                "rejections": rejections
            }
        })
        
    return results
