from sqlalchemy import Column, Integer, String, Float, JSON, DateTime
from sqlalchemy.sql import func
from app.database import Base

class PatientCase(Base):
    __tablename__ = "patient_cases"

    id = Column(Integer, primary_key=True, index=True)
    patient_identifier = Column(String(50), index=True)
    age = Column(Integer)
    gender = Column(String(20))
    infection_type = Column(String(100))
    bacteria_name = Column(String(100))
    prior_antibiotic_usage = Column(String(255))
    comorbidities = Column(String(255))
    location = Column(String(100))
    
    # Prediction Outputs using JSON type
    prediction_results = Column(JSON) 
    recommendations = Column(JSON) 
    mdro_risk_probability = Column(Float)
    stewardship_score = Column(Float)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

class HeatmapData(Base):
    __tablename__ = "heatmap_data"
    
    id = Column(Integer, primary_key=True, index=True)
    state = Column(String(100), index=True)
    bacteria_name = Column(String(100), index=True)
    antibiotic = Column(String(100), index=True)
    resistance_percentage = Column(Float)
    time_period = Column(String(50))
