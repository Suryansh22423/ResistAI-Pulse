from pydantic import BaseModel
from typing import List, Dict, Optional, Any
from datetime import datetime

class PatientDataInput(BaseModel):
    patient_identifier: str = "Anonymous"
    age: int
    gender: str
    infection_type: str
    bacteria_name: str
    prior_antibiotic_usage: str = "None"
    comorbidities: str = "None"
    location: str

class RecommendationOutput(BaseModel):
    antibiotic: str
    confidence: float
    rationale: str
    aware_category: str

class PredictionOutput(BaseModel):
    resistance_probabilities: Dict[str, float]
    recommendations: List[RecommendationOutput]
    mdro_risk_probability: float
    stewardship_score: float

class PatientCaseBase(PatientDataInput):
    prediction_results: Dict[str, float]
    recommendations: List[RecommendationOutput]
    mdro_risk_probability: float
    stewardship_score: float

class PatientCaseCreate(PatientCaseBase):
    pass

class PatientCaseResponse(PatientCaseBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class HeatmapDataResponse(BaseModel):
    state: str
    bacteria_name: str
    antibiotic: str
    resistance_percentage: float
    time_period: str

    class Config:
        from_attributes = True
