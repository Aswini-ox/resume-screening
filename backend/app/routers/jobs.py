"""Create job descriptions and rank all uploaded resumes against one."""
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Job, Resume
from ..schemas import JobCreate, JobOut, RankResponse
from ..nlp.similarity import rank_resumes
from ..utils.cache import get_cache, set_cache

router = APIRouter(prefix="/api/jobs", tags=["jobs"])


@router.post("", response_model=JobOut)
def create_job(payload: JobCreate, db: Session = Depends(get_db)):
    job = Job(title=payload.title, description=payload.description)
    db.add(job)
    db.commit()
    db.refresh(job)
    return job


@router.get("", response_model=list[JobOut])
def list_jobs(db: Session = Depends(get_db)):
    return db.query(Job).order_by(Job.created_at.desc()).all()


@router.get("/{job_id}", response_model=JobOut)
def get_job(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found.")
    return job


@router.get("/{job_id}/rank", response_model=RankResponse)
def rank_candidates(job_id: int, db: Session = Depends(get_db)):
    cache_key = f"rank:{job_id}"
    cached = get_cache(cache_key)
    if cached:
        return cached

    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found.")

    resumes = db.query(Resume).all()
    if not resumes:
        raise HTTPException(status_code=404, detail="No resumes uploaded yet.")

    resume_dicts = [
        {
            "id": r.id,
            "filename": r.filename,
            "candidate_name": r.candidate_name,
            "text": r.raw_text,
            "predicted_category": r.predicted_category,
        }
        for r in resumes
    ]

    result = rank_resumes(job.title, job.description, resume_dicts)
    payload = {
        "job_id": job.id,
        "job_title": job.title,
        "top_keywords": result["top_keywords"],
        "candidates": result["candidates"],
    }
    set_cache(cache_key, payload, ttl_seconds=120)
    return payload
