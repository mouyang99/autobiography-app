"""
AI-powered features endpoints.
"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.db.base import get_db
from app.models.user import User
from app.api.endpoints.auth import get_current_user

router = APIRouter()


# Schemas
class PromptRequest(BaseModel):
    category: str | None = None
    context: str | None = None


class QuestionResponse(BaseModel):
    question: str
    follow_ups: List[str] = []


@router.post("/generate-questions", response_model=List[QuestionResponse])
async def generate_questions(
    request: PromptRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Generate AI-powered interview questions based on context.

    TODO: Integrate with OpenAI GPT-4 or Anthropic Claude.
    """
    # Placeholder questions for now
    questions = [
        QuestionResponse(
            question="Tell me about your earliest childhood memory.",
            follow_ups=[
                "How old were you?",
                "Who was with you?",
                "What emotions do you remember feeling?",
            ],
        ),
        QuestionResponse(
            question="What was your first day of school like?",
            follow_ups=[
                "What was your teacher's name?",
                "Do you remember any classmates?",
                "What did you wear that day?",
            ],
        ),
        QuestionResponse(
            question="Describe your childhood home.",
            follow_ups=[
                "What was your favorite room?",
                "Were there any special places nearby?",
                "What sounds or smells do you remember?",
            ],
        ),
    ]

    return questions


@router.get("/daily-prompt", response_model=QuestionResponse)
async def get_daily_prompt(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Get today's personalized prompt for the user.

    TODO: Implement personalization based on user's existing stories.
    """
    # Placeholder daily prompt
    return QuestionResponse(
        question="What's a lesson you learned from a mistake you made?",
        follow_ups=[
            "How did you feel at the time?",
            "What would you tell your younger self?",
            "Did this experience change you?",
        ],
    )
