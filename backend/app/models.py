"""SQLAlchemy ORM models."""
from datetime import datetime

from sqlalchemy import Column, Integer, String, Float, DateTime, Text

from .database import Base


class Resume(Base):
    """One uploaded resume: extracted text + predicted category."""
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, nullable=False)
    candidate_name = Column(String, nullable=True)
    raw_text = Column(Text, nullable=False)
    predicted_category = Column(String, nullable=True)
    predicted_confidence = Column(Float, nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow)


class Job(Base):
    """A job description to rank resumes against."""
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class TrainingRun(Base):
    """Audit trail of each classifier training run, mirrors what's logged to MLflow."""
    __tablename__ = "training_runs"

    id = Column(Integer, primary_key=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    best_model = Column(String, nullable=False)
    best_accuracy = Column(Float, nullable=False)
    nb_accuracy = Column(Float, nullable=True)
    svm_accuracy = Column(Float, nullable=True)
    logreg_accuracy = Column(Float, nullable=True)
    n_samples = Column(Integer, nullable=False)
    mlflow_run_id = Column(String, nullable=True)
