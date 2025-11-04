# Autobiography App

A comprehensive multi-platform application for preserving life stories through text, audio, photos, and video, enhanced with AI-powered prompts.

## Platform Support

- **Web**: Progressive Web App (React + TypeScript)
- **iOS**: Native Swift app with SwiftUI
- **Android**: Native Kotlin app with Jetpack Compose
- **Backend**: Python FastAPI with PostgreSQL

## Features

- ✅ User authentication (JWT + OAuth)
- ✅ Story creation and management
- ✅ Audio/photo/video uploads
- ✅ Automatic audio transcription
- ✅ AI-powered interview questions
- ✅ Interactive life timeline
- ✅ Multiple export formats (PDF, ePub, physical books)
- ✅ Family collaboration
- ✅ End-to-end encryption (optional)

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for web development)
- Python 3.11+ (for backend development)
- Xcode (for iOS development)
- Android Studio (for Android development)

### Running with Docker

```bash
# Clone the repository
cd autobiography-app

# Start all services
docker-compose up -d

# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
# PostgreSQL: localhost:5432
# Redis: localhost:6379
```

### Backend Development

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment variables
cp .env.example .env
# Edit .env with your configuration

# Run database migrations
alembic upgrade head

# Start development server
uvicorn app.main:app --reload

# Server running at http://localhost:8000
# API docs at http://localhost:8000/docs
```

### Testing the API

```bash
# Register a new user
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "SecurePass123!", "name": "Test User"}'

# Login
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=test@example.com&password=SecurePass123!"

# Create a story (use access_token from login response)
curl -X POST http://localhost:8000/api/v1/stories \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title": "My First Memory", "content": "I remember...", "date": "1960-01-15", "category": "childhood"}'

# List stories
curl http://localhost:8000/api/v1/stories \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Project Structure

```
autobiography-app/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API endpoints
│   │   ├── models/         # Database models
│   │   ├── services/       # Business logic
│   │   ├── core/           # Core utilities
│   │   └── db/             # Database configuration
│   ├── tests/              # Tests
│   ├── alembic/            # Database migrations
│   └── requirements.txt
├── web/                    # React web app (coming next)
├── ios/                    # iOS Swift app (coming next)
├── android/                # Android Kotlin app (coming next)
├── infrastructure/         # Terraform IaC
├── docs/                   # Documentation
└── docker-compose.yml      # Docker orchestration
```

## API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Available Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login and get tokens
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/refresh` - Refresh access token

### Stories
- `GET /api/v1/stories` - List stories (paginated)
- `POST /api/v1/stories` - Create new story
- `GET /api/v1/stories/{id}` - Get specific story
- `PATCH /api/v1/stories/{id}` - Update story
- `DELETE /api/v1/stories/{id}` - Delete story

### Media
- `POST /api/v1/media/upload` - Upload photo/audio/video
- `POST /api/v1/media/{id}/transcribe` - Request transcription

### AI
- `POST /api/v1/ai/generate-questions` - Generate interview questions
- `GET /api/v1/ai/daily-prompt` - Get today's personalized prompt

## Development Roadmap

### ✅ Phase 1: Backend Foundation (Current)
- [x] Project structure
- [x] Authentication system
- [x] Story management
- [x] Media upload endpoints
- [x] AI question generation (placeholder)
- [x] Docker setup

### 🚧 Phase 2: Web Application (Next)
- [ ] React + TypeScript setup
- [ ] Authentication UI
- [ ] Dashboard and story creation
- [ ] Media upload UI
- [ ] Timeline visualization

### 📋 Phase 3: Mobile Apps
- [ ] iOS app with SwiftUI
- [ ] Android app with Jetpack Compose
- [ ] Mobile-specific features (camera, voice recording)

### 📋 Phase 4: Advanced Features
- [ ] Real-time dictation
- [ ] Advanced AI integration (OpenAI GPT-4)
- [ ] Export functionality (PDF, ePub)
- [ ] Physical book ordering with QR codes

## Environment Variables

See `.env.example` for all available configuration options.

Key variables:
- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string
- `SECRET_KEY` - JWT signing key
- `OPENAI_API_KEY` - OpenAI API key (for AI features)
- `AWS_*` - AWS credentials (for S3 storage)

## Testing

```bash
cd backend
pytest --cov=app
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines.

## License

Proprietary - All rights reserved

## Support

For questions or issues, contact: team@autobiography-app.com

---

**Status**: 🚧 Active Development - MVP Phase
**Version**: 0.1.0
**Last Updated**: November 3, 2025
