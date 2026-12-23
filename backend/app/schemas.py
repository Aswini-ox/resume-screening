"""Pydantic request/response schemas."""
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class ResumeOut(BaseModel):
    id: int
    filename: str
    candidate_name: Optional[str] = None
    predicted_category: Optional[str] = None
    predicted_confidence: Optional[float] = None
    uploaded_at: datetime
    text_preview: str

    class Config:
        from_attributes = True


class JobCreate(BaseModel):
    title: str = Field(..., min_length=2)
    description: str = Field(..., min_length=20)


class JobOut(BaseModel):
    id: int
    title: str
    description: str
    created_at: datetime

    class Config:
        from_attributes = True


class RankedCandidate(BaseModel):
    resume_id: int
    filename: str
    candidate_name: Optional[str] = None
    match_score: float
    predicted_category: Optional[str] = None
    matched_keywords: list[str]
    rank: int


class RankResponse(BaseModel):
    job_id: int
    job_title: str
    top_keywords: list[str]
    candidates: list[RankedCandidate]


class TrainRequest(BaseModel):
    test_size: float = Field(0.2, ge=0.1, le=0.4)


class ModelScore(BaseModel):
    model: str
    accuracy: float
    f1_score: float


class TrainResponse(BaseModel):
    run_id: int
    n_samples: int
    best_model: str
    best_accuracy: float
    model_scores: list[ModelScore]
    mlflow_run_id: Optional[str] = None


class TrainingRunOut(BaseModel):
    id: int
    created_at: datetime
    best_model: str
    best_accuracy: float
    n_samples: int

    class Config:
        from_attributes = True
