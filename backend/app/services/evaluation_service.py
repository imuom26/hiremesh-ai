from typing import Any


def calculate_answer_quality(answer: str) -> int:
    """
    Estimate answer quality based on answer length.

    This is temporary local evaluation logic.
    Later, the Mesh AI models can replace this.
    """

    word_count = len(answer.split())

    if word_count >= 100:
        return 90

    if word_count >= 70:
        return 85

    if word_count >= 40:
        return 80

    if word_count >= 20:
        return 72

    if word_count >= 10:
        return 65

    return 55


def create_demo_evaluation(
    questions: list[str],
    answers: list[str],
    candidate_profile: dict[str, Any] | None = None,
):
    """
    Create a local multi-judge interview evaluation.

    This allows HireMesh to continue working while
    external Mesh API credits are unavailable.
    """

    candidate_profile = candidate_profile or {}

    valid_answers = [
        answer.strip()
        for answer in answers
        if isinstance(answer, str) and answer.strip()
    ]

    if not valid_answers:
        average_score = 50
    else:
        answer_scores = [
            calculate_answer_quality(answer)
            for answer in valid_answers
        ]

        average_score = round(
            sum(answer_scores) / len(answer_scores)
        )

    technical_score = min(100, average_score + 2)
    communication_score = min(100, average_score + 1)
    job_fit_score = max(0, average_score - 1)

    consensus_score = round(
        (
            technical_score
            + communication_score
            + job_fit_score
        )
        / 3
    )

    score_difference = (
        max(
            technical_score,
            communication_score,
            job_fit_score,
        )
        - min(
            technical_score,
            communication_score,
            job_fit_score,
        )
    )

    model_agreement = max(0, 100 - score_difference)

    if consensus_score >= 85:
        final_verdict = "Excellent Potential"

    elif consensus_score >= 75:
        final_verdict = "Strong Potential"

    elif consensus_score >= 65:
        final_verdict = "Developing Potential"

    else:
        final_verdict = "Needs More Preparation"

    judges = [
        {
            "name": "Technical Judge",
            "category": "Technical Depth",
            "score": technical_score,
            "feedback": (
                "The candidate demonstrates relevant technical "
                "knowledge and practical project experience. "
                "More detail about technical decisions and system "
                "architecture would strengthen the responses."
            ),
        },
        {
            "name": "Communication Judge",
            "category": "Clarity & Structure",
            "score": communication_score,
            "feedback": (
                "The candidate communicates relevant experience "
                "clearly. Stronger answer structure and measurable "
                "outcomes would make the responses more effective."
            ),
        },
        {
            "name": "Job-Fit Judge",
            "category": "Role Alignment",
            "score": job_fit_score,
            "feedback": (
                "The candidate demonstrates useful experience for "
                "the target position. Connecting project achievements "
                "more directly to job requirements would improve "
                "role alignment."
            ),
        },
    ]

    strengths = [
        "Relevant technical project experience",
        "Practical backend and AI development exposure",
        "Experience integrating AI models into applications",
    ]

    improvements = [
        "Use the STAR method to structure behavioral answers",
        "Include measurable outcomes and project impact",
        "Explain technical decisions and architecture in greater depth",
    ]

    return {
        "status": "demo_mode",
        "message": (
            "Local evaluation generated while "
            "Mesh API credits are unavailable."
        ),
        "consensus_score": consensus_score,
        "model_agreement": model_agreement,
        "final_verdict": final_verdict,
        "judges": judges,
        "consensus": {
            "strengths": strengths,
            "improvements": improvements,
        },
        "evaluation_metadata": {
            "questions_received": len(questions),
            "answers_received": len(answers),
            "valid_answers": len(valid_answers),
        },
    }