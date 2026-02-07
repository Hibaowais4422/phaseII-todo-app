# GIAIC Hackathon II - Phase II Todo Application

## Overview
This is a full-stack web-based Todo application built for GIAIC Hackathon II - Phase II. The application implements both basic and intermediate features as defined in the hackathon requirements using a modern tech stack.

## Tech Stack
- **Frontend**: Next.js 14+ with App Router, Tailwind CSS, and glassmorphism UI design
- **Backend**: FastAPI with Python 3.13
- **Database**: Neon Serverless PostgreSQL with SQLModel ORM
- **Deployment**: Vercel for frontend

## Features
- Basic Todo features: Add, View, Update, Delete, Mark Complete/Incomplete
- Intermediate features: Priorities, Tags, Search, Filter, Sort
- Glassmorphism UI design with responsive layout
- Local development environment (frontend on port 3000, backend on port 8000)

## Project Structure
```
giaic-hackathon-phase2/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── models.py               # SQLModel database models
│   ├── database.py             # Database session and connection
│   ├── api/
│   │   ├── __init__.py
│   │   ├── tasks.py            # Task API routes
│   │   └── tags.py             # Tag API routes
│   ├── schemas/                # Pydantic request/response models
│   │   ├── __init__.py
│   │   ├── task.py
│   │   └── tag.py
│   ├── core/                   # Configuration and settings
│   │   ├── __init__.py
│   │   └── config.py
│   ├── utils/                  # Utility functions
│   │   ├── __init__.py
│   │   └── helpers.py
│   ├── requirements.txt
│   └── .env                    # Environment variables
├── frontend/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with glassmorphism
│   │   ├── page.tsx            # Dashboard/home page
│   │   ├── tasks/
│   │   │   ├── page.tsx        # Task list page
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx    # Individual task page
│   │   │   └── new/
│   │   │       └── page.tsx    # Create new task page
│   │   ├── tags/
│   │   │   ├── page.tsx        # Manage tags page
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── globals.css         # Global styles with glassmorphism
│   ├── components/
│   │   ├── TaskCard.tsx        # Individual task card
│   │   ├── TaskForm.tsx        # Form for creating/updating tasks
│   │   ├── FilterPanel.tsx     # Panel for filtering and sorting
│   │   ├── GlassContainer.tsx  # Reusable glassmorphism container
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   ├── api.ts              # API client library
│   │   └── types.ts            # TypeScript type definitions
│   ├── public/
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── .env.local
├── docs/
│   └── api-reference.md
├── .gitignore
├── README.md
├── pyproject.toml              # Backend dependencies
└── dev_plan.md                 # Development plan
```

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies using Poetry: `poetry install`
3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Configure your Neon PostgreSQL database connection
4. Run the backend server: `poetry run uvicorn main:app --reload --host 127.0.0.1 --port 8000`

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Set up environment variables:
   - Copy `.env.local.example` to `.env.local`
   - Set the backend API URL
4. Run the development server: `npm run dev`

## Running the Application
- Backend will be available at: http://127.0.0.1:8000
- Frontend will be available at: http://localhost:3000
- API documentation available at: http://127.0.0.1:8000/docs

## API Reference
See [docs/api-reference.md](docs/api-reference.md) for detailed API documentation.

## License
This project is part of the GIAIC Hackathon II and is intended for educational purposes.