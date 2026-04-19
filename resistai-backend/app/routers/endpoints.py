from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from fastapi.responses import StreamingResponse
import io

from app.database import get_db
from app.schemas import schemas
from app.crud import crud
from app.ml.model import predict_resistance
from app.utils.pdf_generator import generate_patient_pdf

router = APIRouter()

@router.post("/predict", response_model=schemas.PredictionOutput)
def predict_endpoint(patient_data: schemas.PatientDataInput):
    try:
        result = predict_resistance(patient_data.model_dump())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@router.post("/upload-lab-report")
async def upload_lab_report(file: UploadFile = File(...)):
    # Simulation: In a real app we would use OCR or PDF parsers
    return {
        "status": "success",
        "message": f"Successfully parsed {file.filename}",
        "extracted_data": {
            "bacteria_detected": "E. coli",
            "infection_type": "UTI",
            "notes": "This is a simulated extraction result for demonstration purposes."
        }
    }

@router.get("/heatmap-data", response_model=list[schemas.HeatmapDataResponse])
def heatmap_endpoint(bacteria: str = None, antibiotic: str = None, time_period: str = None, db: Session = Depends(get_db)):
    return crud.get_heatmap_data(db, bacteria=bacteria, antibiotic=antibiotic, time_period=time_period)

@router.post("/save-case", response_model=schemas.PatientCaseResponse)
def save_case_endpoint(case: schemas.PatientCaseCreate, db: Session = Depends(get_db)):
    return crud.create_patient_case(db, case)

@router.get("/recent-cases", response_model=list[schemas.PatientCaseResponse])
def recent_cases_endpoint(limit: int = 10, db: Session = Depends(get_db)):
    return crud.get_recent_cases(db, limit=limit)

@router.post("/generate-pdf-report")
def generate_pdf_endpoint(case_data: schemas.PatientCaseBase):
    try:
        pdf_buffer = generate_patient_pdf(case_data.model_dump())
        return StreamingResponse(
            pdf_buffer, 
            media_type="application/pdf", 
            headers={"Content-Disposition": "attachment; filename=patient_report.pdf"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"PDF generation error: {str(e)}")
