from sqlalchemy.orm import Session
from app.models import models
from app.schemas import schemas

def get_recent_cases(db: Session, limit: int = 10):
    return db.query(models.PatientCase).order_by(models.PatientCase.created_at.desc()).limit(limit).all()

def create_patient_case(db: Session, case: schemas.PatientCaseCreate):
    db_case = models.PatientCase(**case.model_dump())
    db.add(db_case)
    db.commit()
    db.refresh(db_case)
    return db_case

def get_heatmap_data(db: Session, bacteria: str = None, antibiotic: str = None, time_period: str = None):
    query = db.query(models.HeatmapData)
    if bacteria:
        query = query.filter(models.HeatmapData.bacteria_name == bacteria)
    if antibiotic:
        query = query.filter(models.HeatmapData.antibiotic == antibiotic)
    if time_period:
        query = query.filter(models.HeatmapData.time_period == time_period)
    return query.all()

def clear_heatmap_data(db: Session):
    db.query(models.HeatmapData).delete()
    db.commit()

def create_heatmap_entry(db: Session, state: str, bacteria_name: str, antibiotic: str, resistance_percentage: float, time_period: str):
    db_heatmap = models.HeatmapData(
        state=state,
        bacteria_name=bacteria_name,
        antibiotic=antibiotic,
        resistance_percentage=resistance_percentage,
        time_period=time_period
    )
    db.add(db_heatmap)
    db.commit()
    db.refresh(db_heatmap)
    return db_heatmap
