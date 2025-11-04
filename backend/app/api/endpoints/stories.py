"""
Story endpoints.
"""
from typing import List, Optional
from datetime import date
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
import json

from app.db.base import get_db
from app.models.user import User
from app.models.story import Story
from app.api.endpoints.auth import get_current_user

router = APIRouter()


# Schemas
class StoryCreate(BaseModel):
    title: str
    content: Optional[str] = None
    date: Optional[date] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None


class StoryUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    date: Optional[date] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None
    is_published: Optional[str] = None


class StoryResponse(BaseModel):
    id: str
    user_id: str
    title: str
    content: Optional[str]
    date: Optional[date]
    category: Optional[str]
    tags: Optional[List[str]]
    audio_url: Optional[str]
    video_url: Optional[str]
    is_published: str
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


@router.get("", response_model=List[StoryResponse])
async def list_stories(
    limit: int = Query(20, le=100),
    offset: int = Query(0, ge=0),
    category: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """List user's stories with pagination."""
    query = db.query(Story).filter(Story.user_id == current_user.id)

    if category:
        query = query.filter(Story.category == category)

    stories = query.order_by(Story.created_at.desc()).offset(offset).limit(limit).all()

    # Convert stories to response format
    result = []
    for story in stories:
        story_dict = {
            "id": story.id,
            "user_id": story.user_id,
            "title": story.title,
            "content": story.content,
            "date": story.date,
            "category": story.category,
            "tags": story.tags_list,
            "audio_url": story.audio_url,
            "video_url": story.video_url,
            "is_published": story.is_published,
            "created_at": story.created_at.isoformat(),
            "updated_at": story.updated_at.isoformat(),
        }
        result.append(story_dict)

    return result


@router.post("", response_model=StoryResponse, status_code=status.HTTP_201_CREATED)
async def create_story(
    story_data: StoryCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create a new story."""
    new_story = Story(
        user_id=current_user.id,
        title=story_data.title,
        content=story_data.content,
        date=story_data.date,
        category=story_data.category,
    )

    if story_data.tags:
        new_story.set_tags(story_data.tags)

    db.add(new_story)
    db.commit()
    db.refresh(new_story)

    return {
        "id": new_story.id,
        "user_id": new_story.user_id,
        "title": new_story.title,
        "content": new_story.content,
        "date": new_story.date,
        "category": new_story.category,
        "tags": new_story.tags_list,
        "audio_url": new_story.audio_url,
        "video_url": new_story.video_url,
        "is_published": new_story.is_published,
        "created_at": new_story.created_at.isoformat(),
        "updated_at": new_story.updated_at.isoformat(),
    }


@router.get("/{story_id}", response_model=StoryResponse)
async def get_story(
    story_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get a specific story."""
    story = db.query(Story).filter(
        Story.id == story_id, Story.user_id == current_user.id
    ).first()

    if not story:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Story not found"
        )

    return {
        "id": story.id,
        "user_id": story.user_id,
        "title": story.title,
        "content": story.content,
        "date": story.date,
        "category": story.category,
        "tags": story.tags_list,
        "audio_url": story.audio_url,
        "video_url": story.video_url,
        "is_published": story.is_published,
        "created_at": story.created_at.isoformat(),
        "updated_at": story.updated_at.isoformat(),
    }


@router.patch("/{story_id}", response_model=StoryResponse)
async def update_story(
    story_id: str,
    story_data: StoryUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update a story."""
    story = db.query(Story).filter(
        Story.id == story_id, Story.user_id == current_user.id
    ).first()

    if not story:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Story not found"
        )

    # Update fields
    update_data = story_data.dict(exclude_unset=True)
    if 'tags' in update_data:
        story.set_tags(update_data.pop('tags'))

    for field, value in update_data.items():
        setattr(story, field, value)

    db.commit()
    db.refresh(story)

    return {
        "id": story.id,
        "user_id": story.user_id,
        "title": story.title,
        "content": story.content,
        "date": story.date,
        "category": story.category,
        "tags": story.tags_list,
        "audio_url": story.audio_url,
        "video_url": story.video_url,
        "is_published": story.is_published,
        "created_at": story.created_at.isoformat(),
        "updated_at": story.updated_at.isoformat(),
    }


@router.delete("/{story_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_story(
    story_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Delete a story."""
    story = db.query(Story).filter(
        Story.id == story_id, Story.user_id == current_user.id
    ).first()

    if not story:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Story not found"
        )

    db.delete(story)
    db.commit()

    return None
