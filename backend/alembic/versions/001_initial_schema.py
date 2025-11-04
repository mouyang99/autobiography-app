"""Initial schema

Revision ID: 001
Revises:
Create Date: 2025-11-03

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers
revision = '001'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Create enum types
    op.execute("CREATE TYPE subscription_tier AS ENUM ('free', 'premium', 'professional')")
    op.execute("CREATE TYPE media_type AS ENUM ('photo', 'audio', 'video')")

    # Create users table
    op.create_table(
        'users',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('email', sa.String(255), nullable=False, unique=True, index=True),
        sa.Column('name', sa.String(255), nullable=True),
        sa.Column('hashed_password', sa.String(255), nullable=False),
        sa.Column('subscription_tier', postgresql.ENUM('free', 'premium', 'professional', name='subscription_tier'), nullable=False, server_default='free'),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('now()')),
        sa.Column('updated_at', sa.DateTime(), nullable=False, server_default=sa.text('now()')),
    )

    # Create stories table
    op.create_table(
        'stories',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('title', sa.String(500), nullable=False),
        sa.Column('content', sa.Text(), nullable=True),
        sa.Column('transcription', sa.Text(), nullable=True),
        sa.Column('date', sa.Date(), nullable=True),
        sa.Column('category', sa.String(100), nullable=True),
        sa.Column('tags', postgresql.ARRAY(sa.String()), nullable=True),
        sa.Column('audio_url', sa.String(500), nullable=True),
        sa.Column('video_url', sa.String(500), nullable=True),
        sa.Column('is_published', sa.String(10), nullable=False, server_default='draft'),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('now()')),
        sa.Column('updated_at', sa.DateTime(), nullable=False, server_default=sa.text('now()')),
    )

    # Create index on user_id for stories
    op.create_index('ix_stories_user_id', 'stories', ['user_id'])
    op.create_index('ix_stories_date', 'stories', ['date'])
    op.create_index('ix_stories_category', 'stories', ['category'])

    # Create media table
    op.create_table(
        'media',
        sa.Column('id', postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column('user_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('story_id', postgresql.UUID(as_uuid=True), sa.ForeignKey('stories.id'), nullable=True),
        sa.Column('type', postgresql.ENUM('photo', 'audio', 'video', name='media_type'), nullable=False),
        sa.Column('url', sa.String(500), nullable=False),
        sa.Column('thumbnail_url', sa.String(500), nullable=True),
        sa.Column('metadata', postgresql.JSONB(), nullable=True),
        sa.Column('transcription', sa.Text(), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('now()')),
    )

    # Create indexes on media
    op.create_index('ix_media_user_id', 'media', ['user_id'])
    op.create_index('ix_media_story_id', 'media', ['story_id'])


def downgrade() -> None:
    # Drop tables
    op.drop_table('media')
    op.drop_table('stories')
    op.drop_table('users')

    # Drop enum types
    op.execute('DROP TYPE media_type')
    op.execute('DROP TYPE subscription_tier')
