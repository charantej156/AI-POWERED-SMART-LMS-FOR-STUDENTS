from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
from services.grading_service import grade_submission
from services.prediction_service import predict_performance

app = FastAPI(title="LMS AI Service")

class GradingRequest(BaseModel):
    content: str
    type: str # 'SHORT_ANSWER', 'ESSAY'

class PredictionRequest(BaseModel):
    student_id: int
    course_id: int

@app.get("/")
def read_root():
    return {"message": "LMS AI Service is running"}

@app.post("/ml/grade")
def grade(request: GradingRequest):
    try:
        result = grade_submission(request.content, request.type)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ml/predict")
def predict(request: PredictionRequest):
    try:
        score = predict_performance(request.student_id, request.course_id)
        return {"predicted_score": score}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=9000)
