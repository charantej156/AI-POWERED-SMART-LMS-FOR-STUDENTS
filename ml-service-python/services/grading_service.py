from sentence_transformers import SentenceTransformer, util
import torch

# Load model once
model = SentenceTransformer('all-MiniLM-L6-v2')

def grade_submission(content: str, type: str):
    # Mock reference answer for demo purposes. 
    # In real system, this would come from DB via request or fetched here.
    reference_answer = "Machine Learning is a subset of AI that enables systems to learn from data."
    
    if not content:
        return {"score": 0, "feedback": "No content provided."}

    # Compute similarity
    embeddings1 = model.encode(content, convert_to_tensor=True)
    embeddings2 = model.encode(reference_answer, convert_to_tensor=True)
    
    cosine_scores = util.cos_sim(embeddings1, embeddings2)
    score = cosine_scores.item() * 100
    
    feedback = "Good attempt."
    if score > 80:
        feedback = "Excellent answer!"
    elif score > 50:
        feedback = "Good, but could be more precise."
    else:
        feedback = "Needs improvement. Please review the material."
        
    return {
        "score": round(score, 2),
        "feedback": feedback
    }
