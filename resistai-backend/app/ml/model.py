import joblib
import os
import pandas as pd

MODEL_PATH = os.path.join(os.path.dirname(__file__), "resistai_model.joblib")

AWARE_MAPPING = {
    "Amoxicillin": "Access",
    "Ceftriaxone": "Watch",
    "Ciprofloxacin": "Watch",
    "Meropenem": "Watch",
    "Vancomycin": "Watch",
    "Colistin": "Reserve"
}

def load_model():
    if not os.path.exists(MODEL_PATH):
        from app.ml.trainer import train_and_save_model
        train_and_save_model()
    return joblib.load(MODEL_PATH)

def predict_resistance(patient_data: dict):
    model = load_model()
    
    # Map input mapping to model features
    df = pd.DataFrame([{
        "age": patient_data.get("age"),
        "gender": patient_data.get("gender"),
        "location": patient_data.get("location"),
        "bacteria": patient_data.get("bacteria_name"),
        "infection_type": patient_data.get("infection_type"),
        "prior_antibiotic_usage": patient_data.get("prior_antibiotic_usage")
    }])
    
    antibiotics = ["Ciprofloxacin", "Meropenem", "Ceftriaxone", "Amoxicillin", "Vancomycin", "Colistin"]
    preds = model.predict(df)[0]
    res_probs = {abx: round(float(prob) * 100, 2) for abx, prob in zip(antibiotics, preds)}
    
    recommendations = []
    sorted_abx = sorted(res_probs.items(), key=lambda x: x[1])
    for abx, res in sorted_abx:
        aware = AWARE_MAPPING.get(abx, "Unknown")
        if res < 60.0:
            if aware == "Access":
                rat = "Highly recommended. First-line Access group antibiotic with low predicted resistance."
            elif aware == "Watch":
                rat = "Recommended due to low resistance, but monitor usage (Watch group)."
            elif aware == "Reserve":
                rat = "Effective, but should be strictly reserved for multi-drug resistant infections."
            
            recommendations.append({
                "antibiotic": abx,
                "confidence": round(100.0 - res, 2),
                "rationale": rat,
                "aware_category": aware
            })
            
    if not recommendations:
        abx = "Colistin"
        recommendations.append({
            "antibiotic": abx,
            "confidence": round(100.0 - res_probs[abx], 2),
            "rationale": "High resistance observed across standard options. Escalating to Reserve category required.",
            "aware_category": "Reserve"
        })
            
    recommendations = recommendations[:3]
    mdro_risk = sum(res > 50.0 for res in res_probs.values()) / len(res_probs) * 100.0
    
    stewardship_score = 100.0
    if recommendations and recommendations[0]["aware_category"] == "Reserve":
        stewardship_score -= 40
    elif recommendations and recommendations[0]["aware_category"] == "Watch":
        stewardship_score -= 15
    stewardship_score -= (max(0, mdro_risk - 20))
    
    return {
        "resistance_probabilities": res_probs,
        "recommendations": recommendations,
        "mdro_risk_probability": round(mdro_risk, 2),
        "stewardship_score": max(0.0, min(100.0, round(stewardship_score, 2)))
    }
