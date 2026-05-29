from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os

from github_service import fetch_repo_metrics
from ml_model import predict_health_score

app = FastAPI(title="RepoMetrics AI", description="Predicts open source repository health.", version="1.0.0")

# Setup CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for daily project
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class RepoRequest(BaseModel):
    url: str
    token: str = None  # Optional GitHub PAT

@app.get("/")
def root():
    return {"message": "RepoMetrics AI API is running"}

@app.post("/api/analyze")
def analyze_repo(request: RepoRequest):
    try:
        # 1. Fetch data
        metrics = fetch_repo_metrics(request.url, request.token)
        
        # 2. Process with ML model
        analysis_result = predict_health_score(metrics)
        
        # 3. Construct response
        return {
            "status": "success",
            "repo_name": metrics.get("name"),
            "description": metrics.get("description"),
            "raw_metrics": metrics,
            "analysis": analysis_result
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")
