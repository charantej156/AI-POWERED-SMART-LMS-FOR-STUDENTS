from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "LMS AI Service is running"}

def test_predict():
    response = client.post("/ml/predict", json={"student_id": 1, "course_id": 1})
    assert response.status_code == 200
    assert "predicted_score" in response.json()

def test_grade():
    response = client.post("/ml/grade", json={"content": "Machine Learning is AI.", "type": "SHORT_ANSWER"})
    assert response.status_code == 200
    assert "score" in response.json()
