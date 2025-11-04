"""
Media model for photos, audio, and video.
"""
import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
import json

from app.db.base import Base


class Media(Base):
    """Media model."""

    __tablename__ = "media"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    story_id = Column(String(36), ForeignKey("stories.id"), nullable=True)
    type = Column(String(50), nullable=False)  # photo, audio, video
    url = Column(String(500), nullable=False)
    thumbnail_url = Column(String(500), nullable=True)
    file_metadata = Column(Text, nullable=True)  # Store as JSON string for SQLite
    transcription = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    # Relationships
    user = relationship("User", back_populates="media")
    story = relationship("Story", back_populates="media_items")

    @property
    def metadata_dict(self):
        """Get metadata as dict."""
        if self.file_metadata:
            try:
                return json.loads(self.file_metadata)
            except:
                return {}
        return {}

    def set_metadata(self, metadata_dict):
        """Set metadata from dict."""
        if metadata_dict:
            self.file_metadata = json.dumps(metadata_dict)
        else:
            self.file_metadata = None

    def __repr__(self):
        return f"<Media(id={self.id}, type={self.type})>"
