"""
Story model.
"""
import uuid
from datetime import datetime
from sqlalchemy import Column, String, Text, DateTime, Date, ForeignKey
from sqlalchemy.orm import relationship
import json

from app.db.base import Base


class Story(Base):
    """Story model."""

    __tablename__ = "stories"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    title = Column(String(500), nullable=False)
    content = Column(Text, nullable=True)
    transcription = Column(Text, nullable=True)
    date = Column(Date, nullable=True)
    category = Column(String(100), nullable=True)
    tags = Column(Text, nullable=True)  # Store as JSON string for SQLite
    audio_url = Column(String(500), nullable=True)
    video_url = Column(String(500), nullable=True)
    is_published = Column(String(10), default="draft", nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    # Relationships
    user = relationship("User", back_populates="stories")
    media_items = relationship("Media", back_populates="story", cascade="all, delete-orphan")

    @property
    def tags_list(self):
        """Get tags as list."""
        if self.tags:
            try:
                return json.loads(self.tags)
            except:
                return []
        return []

    def set_tags(self, tags_list):
        """Set tags from list."""
        if tags_list:
            self.tags = json.dumps(tags_list)
        else:
            self.tags = None

    def __repr__(self):
        return f"<Story(id={self.id}, title={self.title})>"
