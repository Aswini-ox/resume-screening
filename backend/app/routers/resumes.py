"""Upload resumes, list them, and view extracted text."""
import re
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Resume
from ..schemas import ResumeOut
from ..nlp.extraction import extract_text
from ..nlp.classify import predict_category, ClassifierNotTrainedError
from ..utils.cache import invalidate_prefix

router = APIRouter(prefix="/api/resumes", tags=["resumes"])

NAME_LINE_RE = re.compile(r"^[A-Z][a-zA-Z.'-]+(?:\s+[A-Z][a-zA-Z.'-]+){1,3}$")


def _guess_candidate_name(text: str) -> str | None:
    """Best-effort heuristic: the first line that looks like 'First Last' is
    usually the candidate's name at the top of a resume."""
    for line in text.strip().splitlines()[:5]:
        line = line.strip()
        if 4 <= len(line) <= 40 and NAME_LINE_RE.match(line):
            return line
    return None


def _to_out(resume: Resume) -> ResumeOut:
    preview = resume.raw_text[:280] + ("…" if len(resume.raw_text) > 280 else "")
    return ResumeOut(
        id=resume.id,
        filename=resume.filename,
        candidate_name=resume.candidate_name,
        predicted_category=resume.predicted_category,
        predicted_confidence=resume.predicted_confidence,
        uploaded_at=resume.uploaded_at,
        text_preview=preview,
    )


@router.post("/upload", response_model=ResumeOut)
async def upload_resume(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content = await file.read()
    text = extract_text(file.filename, content)

    candidate_name = _guess_candidate_name(text)

    predicted_category = None
    predicted_confidence = None
    try:
        result = predict_category(text)
        predicted_category = result["category"]
        predicted_confidence = result["confidence"]
    except ClassifierNotTrainedError:
        pass  # classifier is optional at upload time — ranking still works without it

    resume = Resume(
        filename=file.filename,
        candidate_name=candidate_name,
        raw_text=text,
        predicted_category=predicted_category,
        predicted_confidence=predicted_confidence,
    )
    db.add(resume)
    db.commit()
    db.refresh(resume)

    invalidate_prefix("rank:")
    return _to_out(resume)


@router.get("", response_model=list[ResumeOut])
def list_resumes(db: Session = Depends(get_db)):
    resumes = db.query(Resume).order_by(Resume.uploaded_at.desc()).all()
    return [_to_out(r) for r in resumes]


@router.get("/{resume_id}", response_model=ResumeOut)
def get_resume(resume_id: int, db: Session = Depends(get_db)):
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found.")
    return _to_out(resume)


@router.delete("/{resume_id}")
def delete_resume(resume_id: int, db: Session = Depends(get_db)):
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found.")
    db.delete(resume)
    db.commit()
    invalidate_prefix("rank:")
    return {"deleted": resume_id}
