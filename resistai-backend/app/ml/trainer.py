import pandas as pd
import numpy as np
import random
import joblib
import os
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import RandomForestRegressor

# Constants
STATES = ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "Rajasthan", "Gujarat", "Kerala", "Uttar Pradesh", "West Bengal", "Punjab"]
BACTERIA = [
    "Escherichia coli", "Klebsiella pneumoniae", "Staphylococcus aureus",
    "Pseudomonas aeruginosa", "Acinetobacter baumannii", "Enterococcus faecalis",
    "Streptococcus pneumoniae", "Proteus mirabilis", "Salmonella typhi",
    "Mycobacterium tuberculosis", "Enterobacter cloacae", "Serratia marcescens", 
    "Proteus vulgaris", "Salmonella enterica", "Shigella flexneri", 
    "Neisseria gonorrhoeae", "Neisseria meningitidis", "Haemophilus influenzae", 
    "Helicobacter pylori", "Campylobacter jejuni", "Morganella morganii", 
    "Citrobacter freundii", "Burkholderia cepacia", "Stenotrophomonas maltophilia", 
    "Streptococcus pyogenes", "Streptococcus agalactiae", "Enterococcus faecium", 
    "Staphylococcus epidermidis", "Clostridioides difficile", "Listeria monocytogenes", 
    "Corynebacterium diphtheriae", "Cutibacterium acnes", "Mycoplasma pneumoniae", 
    "Chlamydia trachomatis", "Legionella pneumophila"
]
ANTIBIOTICS = ["Ciprofloxacin", "Meropenem", "Ceftriaxone", "Amoxicillin", "Vancomycin", "Colistin"]
INFECTIONS = ["UTI", "Pneumonia", "Sepsis", "Skin Infection", "Surgical Site Infection", "Meningitis"]
PRIOR_USAGE = ["None", "Amoxicillin", "Ciprofloxacin", "Ceftriaxone", "Multiple"]

def generate_synthetic_data(num_samples=2000):
    np.random.seed(42)
    data = []
    
    for _ in range(num_samples):
        age = np.random.randint(1, 90)
        gender = random.choice(["Male", "Female"])
        location = random.choice(STATES)
        bacteria = random.choice(BACTERIA)
        infection = random.choice(INFECTIONS)
        prior_abx = random.choice(PRIOR_USAGE)
        
        # Base resistance chance
        base_res = 0.2
        
        # Adjust probabilities based on features mapping to User request heuristics
        if location in ["Rajasthan", "Delhi"] and bacteria in ["Escherichia coli", "Klebsiella pneumoniae"]:
            base_res += 0.3
        if prior_abx == "Multiple":
            base_res += 0.2
        if age > 65:
            base_res += 0.1
        if bacteria == "Acinetobacter baumannii":
            base_res += 0.4
            
        # Target Resistance Probabilities per Antibiotic (0 to 1 scale)
        res_probs = {}
        for abx in ANTIBIOTICS:
            noise = np.random.uniform(-0.1, 0.2)
            prob = min(max(base_res + noise, 0.0), 1.0)
            
            # Specific antibiotic affinities
            if bacteria == "Staphylococcus aureus" and abx == "Vancomycin":
                prob = min(prob - 0.2, 1.0) # Lower resistance usually
            if abx == "Colistin":
                prob = max(prob - 0.4, 0.0) # Reserve drug, usually lower resistance
            
            res_probs[abx] = max(0.0, min(1.0, prob))
            
        row = {
            "age": age,
            "gender": gender,
            "location": location,
            "bacteria": bacteria,
            "infection_type": infection,
            "prior_antibiotic_usage": prior_abx
        }
        for abx in ANTIBIOTICS:
            row[abx] = res_probs[abx]
            
        data.append(row)
        
    return pd.DataFrame(data)

def train_and_save_model():
    print("Generating synthetic data...")
    df = generate_synthetic_data(5000)
    
    X = df[["age", "gender", "location", "bacteria", "infection_type", "prior_antibiotic_usage"]]
    y = df[ANTIBIOTICS]
    
    # Preprocessor
    categorical_features = ["gender", "location", "bacteria", "infection_type", "prior_antibiotic_usage"]
    numeric_features = ["age"]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ("num", StandardScaler(), numeric_features),
            ("cat", OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ]
    )
    
    # Model
    model = Pipeline(steps=[
        ("preprocessor", preprocessor),
        ("regressor", RandomForestRegressor(n_estimators=50, random_state=42))
    ])
    
    print("Training the ML model...")
    model.fit(X, y)
    
    # Save model
    model_dir = os.path.dirname(os.path.abspath(__file__))
    model_path = os.path.join(model_dir, "resistai_model.joblib")
    joblib.dump(model, model_path)
    print(f"Model saved completely at {model_path}.")
    return model_path

if __name__ == "__main__":
    train_and_save_model()
