from typing import Any

from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.services.evaluation_service import create_demo_evaluation


router = APIRouter(
    prefix="/evaluation",
    tags=["Evaluation"],
)


class InterviewSubmission(BaseModel):
    questions: list[str]
    answers: list[str]
    candidate_profile: dict[str, Any] = Field(default_factory=dict)


@router.post("/analyze")
async def analyze_interview(submission: InterviewSubmission):
    """
    Analyze the completed interview and return
    multi-model-style evaluation results.
    """

    if not submission.questions:
        return {
            "status": "error",
            "message": "No interview questions were provided.",
        }

    if not submission.answers:
        return {
            "status": "error",
            "message": "No interview answers were provided.",
        }

    evaluation = create_demo_evaluation(
        questions=submission.questions,
        answers=submission.answers,
        candidate_profile=submission.candidate_profile,
    )

    return evaluation