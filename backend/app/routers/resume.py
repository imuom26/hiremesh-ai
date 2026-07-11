import os
import shutil

from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from app.services.mesh_service import analyze_candidate
from app.services.resume_parser import extract_resume_text

router = APIRouter(
    prefix="/resume",
    tags=["Resume"],
)

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...),
):
    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="A resume file is required.",
        )

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF resumes are currently supported.",
        )

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        resume_text = extract_resume_text(file_path)

        if not resume_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text could be extracted from the PDF.",
            )

        candidate_profile = analyze_candidate(
            resume_text=resume_text,
            job_description=job_description,
        )

        return {
            "filename": file.filename,
            "resume_characters": len(resume_text),
            "candidate_profile": candidate_profile,
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error),
        )