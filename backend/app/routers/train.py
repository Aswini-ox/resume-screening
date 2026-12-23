"""Trigger classifier training and inspect run history."""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import TrainingRun
from ..schemas import TrainRequest, TrainResponse, ModelScore, TrainingRunOut
from ..nlp.train import run_training
import os

router = APIRouter(prefix="/api/train", tags=["train"])

SAMPLE_PATH = "./data/synthetic_resumes.csv"


@router.post("", response_model=TrainResponse)
def train(request: TrainRequest, db: Session = Depends(get_db)):
    if not os.path.exists(SAMPLE_PATH):
        raise HTTPException(status_code=404, detail=f"Training data not found: {SAMPLE_PATH}")

    result = run_training(SAMPLE_PATH, test_size=request.test_size)

    scores_by_model = {s["model"]: s for s in result["model_scores"]}
    run_record = TrainingRun(
        best_model=result["best_model"],
        best_accuracy=result["best_accuracy"],
        nb_accuracy=scores_by_model.get("Naive Bayes", {}).get("accuracy"),
        svm_accuracy=scores_by_model.get("SVM", {}).get("accuracy"),
        logreg_accuracy=scores_by_model.get("Logistic Regression", {}).get("accuracy"),
        n_samples=result["n_samples"],
        mlflow_run_id=result["mlflow_run_id"],
    )
    db.add(run_record)
    db.commit()
    db.refresh(run_record)

    return TrainResponse(
        run_id=run_record.id,
        n_samples=result["n_samples"],
        best_model=result["best_model"],
        best_accuracy=round(result["best_accuracy"], 4),
        model_scores=[ModelScore(**s) for s in result["model_scores"]],
        mlflow_run_id=result["mlflow_run_id"],
    )


@router.get("/history", response_model=list[TrainingRunOut])
def training_history(db: Session = Depends(get_db)):
    runs = db.query(TrainingRun).order_by(TrainingRun.created_at.desc()).limit(20).all()
    return runs
