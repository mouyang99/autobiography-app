"""
Initialize the database with tables.
Simple script for SQLite setup without migrations.
"""
from app.db.base import Base, engine
from app.models.user import User
from app.models.story import Story
from app.models.media import Media

print("Creating database tables...")
Base.metadata.create_all(bind=engine)
print("✅ Database tables created successfully!")
print("Database file: autobiography.db")
