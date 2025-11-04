# Autobiography App - Web Frontend

Modern React web application for the Autobiography App.

## Tech Stack

- React 18 with TypeScript
- Vite (build tool)
- Material-UI (components)
- Redux Toolkit (state management)
- React Router (navigation)
- Axios (API client)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Setup

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env` and set:
```
VITE_API_URL=http://localhost:8000/api/v1
```

### Run Development Server

```bash
npm run dev
```

The app will be available at http://localhost:3000

### Build for Production

```bash
npm run build
```

## Features

- ✅ User authentication (login/register)
- ✅ Dashboard with daily AI prompts
- ✅ Story creation and editing
- ✅ Story list with categories and tags
- ✅ Responsive design (mobile-friendly)
- ✅ Material-UI theming
- 🚧 Timeline visualization (coming soon)
- 🚧 Media upload (coming soon)
- 🚧 Export functionality (coming soon)

## Project Structure

```
src/
├── components/       # Reusable components
│   └── Layout.tsx   # Main app layout
├── pages/           # Page components
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── Dashboard.tsx
│   ├── StoryCreate.tsx
│   ├── StoryEdit.tsx
│   ├── StoryList.tsx
│   └── ...
├── store/           # Redux store
│   ├── index.ts
│   ├── authSlice.ts
│   └── storiesSlice.ts
├── services/        # API services
│   └── api.ts
├── theme.ts         # MUI theme configuration
├── App.tsx          # Root component
└── main.tsx         # Entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## API Integration

The app connects to the FastAPI backend at `http://localhost:8000/api/v1`.

All API calls use Axios with automatic JWT token handling and refresh.

## Deployment

Build the app:
```bash
npm run build
```

Deploy the `dist/` directory to your hosting provider (Vercel, Netlify, AWS S3, etc.).

Make sure to set the `VITE_API_URL` environment variable to your production API URL.
