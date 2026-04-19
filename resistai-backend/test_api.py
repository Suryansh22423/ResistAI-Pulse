from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200

def test_predict():
    payload = {
        "age": 45,
        "gender": "Female",
        "location": "Delhi",
        "bacteria_name": "E. coli",
        "infection_type": "UTI",
        "prior_antibiotic_usage": "Ciprofloxacin",
        "patient_identifier": "TEST-1"
    }
    response = client.post("/api/predict", json=payload)
    if response.status_code != 200:
        print("Predict Failed:", response.json())
        assert False
    res = response.json()
    assert "resistance_probabilities" in res
    assert "recommendations" in res
    print("Predict OK")

def test_heatmap():
    response = client.get("/api/heatmap-data")
    if response.status_code != 200:
        print("Heatmap Failed:", response.json())
        assert False
    res = response.json()
    assert isinstance(res, list)
    print("Heatmap OK")

if __name__ == "__main__":
    test_read_root()
    test_predict()
    test_heatmap()
    print("ALL BASIC TESTS PASSED")
