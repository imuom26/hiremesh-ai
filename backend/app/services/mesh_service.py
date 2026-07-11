import os
import json
import requests
from dotenv import load_dotenv


# Load variables from backend/.env
load_dotenv()


MESH_API_KEY = os.getenv("MESH_API_KEY")

MESH_API_URL = "https://api.meshapi.ai/v1/chat/completions"


def analyze_candidate(resume_text: str, job_description: str):

    # Make sure the API key exists
    if not MESH_API_KEY:
        raise ValueError(
            "MESH_API_KEY was not found. Check your backend/.env file."
        )

    prompt = f"""
You are an expert AI technical interviewer and career evaluator.

Analyze the candidate's resume against the target job description.

CANDIDATE RESUME:
{resume_text}

TARGET JOB DESCRIPTION:
{job_description}

Return ONLY valid JSON using exactly this structure:

{{
    "candidate_analysis": {{
        "summary": "Short evaluation of the candidate",
        "strengths": [
            "Strength 1",
            "Strength 2",
            "Strength 3"
        ],
        "focus_areas": [
            "Area 1",
            "Area 2",
            "Area 3"
        ]
    }},
    "interview_questions": [
        "Question 1",
        "Question 2",
        "Question 3",
        "Question 4",
        "Question 5"
    ]
}}
"""

    payload = {
        "model": "ai21/jamba-1-5-large-v1",
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are an expert technical interviewer. "
                    "Always return valid JSON."
                ),
            },
            {
                "role": "user",
                "content": prompt,
            },
        ],
    }

    headers = {
        "Authorization": f"Bearer {MESH_API_KEY}",
        "Content-Type": "application/json",
    }

    try:
        # Real Mesh API call
        response = requests.post(
            MESH_API_URL,
            headers=headers,
            json=payload,
            timeout=60,
        )

        # Mesh account currently has no credits
        if response.status_code == 402:
            return {
                "status": "demo_mode",
                "message": "Mesh API credits are currently unavailable.",
                "candidate_analysis": {
                    "summary": (
                        "The resume was successfully uploaded and processed. "
                        "The candidate demonstrates relevant technical "
                        "experience for the target position."
                    ),
                    "strengths": [
                        "Relevant technical background",
                        "Experience with AI and software projects",
                        "Practical backend development experience",
                    ],
                    "focus_areas": [
                        "Explain technical decisions clearly",
                        "Prepare examples of problem-solving",
                        "Connect project experience to the target role",
                    ],
                },
                "interview_questions": [
                    (
                        "Tell me about yourself and your experience "
                        "with AI projects."
                    ),
                    (
                        "Describe a challenging technical problem "
                        "you solved."
                    ),
                    (
                        "How have you used Python and FastAPI "
                        "in your projects?"
                    ),
                    (
                        "Explain one machine learning project "
                        "you are proud of."
                    ),
                    "Why are you interested in this role?",
                ],
            }

        # Raise errors for other unsuccessful responses
        response.raise_for_status()

        result = response.json()

        ai_content = result["choices"][0]["message"]["content"]

        try:
            parsed_content = json.loads(ai_content)

            return {
                "status": "success",
                "message": "Candidate analyzed successfully using Mesh API.",
                **parsed_content,
            }

        except json.JSONDecodeError:
            return {
                "status": "success",
                "message": "Mesh API responded successfully.",
                "raw_analysis": ai_content,
            }

    except requests.exceptions.Timeout:
        return {
            "status": "error",
            "message": "The Mesh API request timed out.",
        }

    except requests.exceptions.RequestException as error:
        return {
            "status": "error",
            "message": f"Mesh API request failed: {str(error)}",
        }

    except Exception as error:
        return {
            "status": "error",
            "message": f"Unexpected error: {str(error)}",
        }