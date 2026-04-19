import os
import random
from app.database import engine, Base, SessionLocal
from app.crud.crud import create_heatmap_entry, clear_heatmap_data
from app.ml.trainer import train_and_save_model, STATES, BACTERIA, ANTIBIOTICS

def init_db():
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    
    # Train model if not exists
    model_path = os.path.join(os.path.dirname(__file__), "app", "ml", "resistai_model.joblib")
    if not os.path.exists(model_path):
        train_and_save_model()
    
    print("Seeding Heatmap Data...")
    db = SessionLocal()
    clear_heatmap_data(db)
    
    for state in STATES:
        for _ in range(30):
            bacteria = random.choice(BACTERIA)
            abx = random.choice(ANTIBIOTICS)
            res_prob = random.uniform(20.0, 80.0)
            
            if state in ["Rajasthan", "Delhi"] and bacteria in ["E. coli", "Klebsiella pneumoniae"]:
                res_prob = min(100.0, res_prob + 30.0)
                
            create_heatmap_entry(
                db=db,
                state=state,
                bacteria_name=bacteria,
                antibiotic=abx,
                resistance_percentage=round(res_prob, 2),
                time_period="2026-Q1"
            )
            
    db.close()
    print("Database Initialization and ML seeding complete.")

if __name__ == "__main__":
    init_db()
