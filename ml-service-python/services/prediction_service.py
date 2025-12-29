import random

def predict_performance(student_id: int, course_id: int):
    # Mock prediction logic
    # In real system, load XGBoost model and predict based on student history
    
    # Return a random score between 60 and 100 for demo
    predicted_score = random.uniform(60, 100)
    return round(predicted_score, 2)
