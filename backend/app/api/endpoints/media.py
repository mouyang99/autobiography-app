"""
Media upload and management endpoints.
"""
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.db.base import get_db
from app.models.user import User
from app.models.media import Media
from app.api.endpoints.auth import get_current_user

router = APIRouter()


# Schemas
class MediaResponse(BaseModel):
    id: str
    user_id: str
    story_id: str | None
    type: str
    url: str
    thumbnail_url: str | None

    class Config:
        from_attributes = True

    @classmethod
    def from_media(cls, media: Media):
        return cls(
            id=media.id,
            user_id=media.user_id,
            story_id=media.story_id,
            type=media.type,
            url=media.url,
            thumbnail_url=media.thumbnail_url,
        )


@router.post("/upload", response_model=MediaResponse, status_code=status.HTTP_201_CREATED)
async def upload_media(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Upload media file (photo, audio, or video).

    Note: In production, this would upload to S3. For now, returns placeholder.
    """
    # Determine media type from file extension
    file_extension = file.filename.split(".")[-1].lower()

    if file_extension in ["jpg", "jpeg", "png", "heif", "webp"]:
        media_type = "photo"
    elif file_extension in ["mp3", "wav", "m4a", "ogg", "webm"]:
        media_type = "audio"
    elif file_extension in ["mp4", "mov", "avi"]:
        media_type = "video"
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file type: {file_extension}",
        )

    # TODO: Upload to S3
    # For now, create placeholder URL
    placeholder_url = f"https://cdn.autobiography-app.com/media/{current_user.id}/{file.filename}"

    new_media = Media(
        user_id=current_user.id,
        type=media_type,
        url=placeholder_url,
    )
    new_media.set_metadata({"original_filename": file.filename, "content_type": file.content_type})

    db.add(new_media)
    db.commit()
    db.refresh(new_media)

    return new_media


@router.post("/{media_id}/transcribe", status_code=status.HTTP_202_ACCEPTED)
async def transcribe_media(
    media_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """
    Request transcription for audio/video media.

    Returns 202 Accepted - transcription happens in background.
    """
    media = db.query(Media).filter(
        Media.id == media_id, Media.user_id == current_user.id
    ).first()

    if not media:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Media not found"
        )

    if media.type not in ["audio", "video"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Transcription only available for audio/video",
        )

    # TODO: Queue transcription job with Celery + AWS Transcribe
    # For now, return accepted status

    return {
        "message": "Transcription job queued",
        "media_id": str(media.id),
        "status": "processing",
    }
