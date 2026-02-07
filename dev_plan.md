# Development Plan for Phase II - Full-Stack Web Todo Application

## Project Overview

This plan outlines the development of a full-stack web-based Todo application for GIAIC Hackathon II - Phase II. The application will be built using Next.js for the frontend, FastAPI for the backend, and Neon Serverless PostgreSQL for the database. The application will implement both basic and intermediate features as defined in the hackathon requirements.

### Target Audience
Qwen as Senior AI Architect & Agentic Developer

### Focus
- Create a clean, sequential, granular development plan based on the approved constitution and 02-detailed-spec-phase2.md
- Cover exactly the hackathon PDF requirements for Phase II: Basic 5 features + Intermediate (Priorities/Tags, Search/Filter, Sort)
- Use Reusable Intelligence (Agent Skills) for bonus: Database Agent, Backend Agent, Frontend Agent
- Avoid all previous errors: CORS middleware in FastAPI, correct fetch URL, 'use client' in Next.js components, venv activation, package installs

### Success Criteria
- Plan divided into logical phases (Backend Setup, DB Schema, API Routes, Frontend Setup, UI Components, Integration, Testing, Vercel Deploy)
- Each phase has small atomic tasks with [ ] checkboxes
- Tasks include file creation, code generation, type hints, validation, CORS fix, fetch setup
- Final tasks include local run (backend 8000, frontend 3000), Vercel deploy, testing (Network tab status 200), demo video script

### Constraints
- Python 3.13 + UV for backend
- Node.js 18+ for frontend
- Neon DB with DATABASE_URL in .env
- No auth in Phase II
- No Phase III+ features
- Spec-driven flow: code only after spec approval
- Avoid past issues: Always add CORS, use absolute imports, install packages in venv, test Network tab

## Technical Context

### Backend Technologies
- **Framework**: FastAPI (Python 3.13)
- **Database ORM**: SQLModel
- **Database**: Neon Serverless PostgreSQL
- **Package Manager**: UV
- **Server**: Uvicorn ASGI server

### Frontend Technologies
- **Framework**: Next.js 14+ (with App Router)
- **Styling**: Tailwind CSS with glassmorphism effects
- **Package Manager**: npm/pnpm
- **Deployment**: Vercel

### Key Integrations
- **API Communication**: Fetch API with CORS configuration
- **Database Connection**: SQLModel with Neon PostgreSQL
- **UI Design**: Glassmorphism UI components

### Architecture Pattern
- **Backend**: RESTful API with FastAPI
- **Frontend**: Component-based architecture with Next.js App Router
- **Data Flow**: Unidirectional (Client → API → Database → API → Client)

## Constitution Check

Based on the project constitution, this plan adheres to the following principles:

- **Strict Spec-Driven Development**: All code will be generated based on approved specifications only
- **Fresh Start Policy**: No code from Phase I or previous attempts will be reused
- **Perfection in Specifications**: Specifications will be refined until perfect before implementation
- **Reusable Intelligence Implementation**: Using Database Agent, Backend Agent, and Frontend Agent
- **Exact PDF Compliance**: Following Phase II requirements exactly (Basic 5 + Intermediate features)
- **Quality Assurance**: Clean code with type hints, modular architecture, and proper documentation

## Gates

### Pre-Development Gates
- [ ] Specification document approved and finalized
- [ ] All technology stack decisions validated
- [ ] Development environment prepared
- [ ] Database connection established

### Development Gates
- [ ] Backend API endpoints tested and verified
- [ ] Frontend components integrated with backend
- [ ] All features (Basic 5 + Intermediate) functional
- [ ] Glassmorphism UI implemented and validated
- [ ] Data persistence confirmed across sessions

### Post-Development Gates
- [ ] Local development environment working (frontend: 3000, backend: 8000)
- [ ] Vercel deployment successful
- [ ] All acceptance criteria met
- [ ] Demo video prepared

## Phase 0: Research & Resolution

### Research Tasks
- [ ] Research SQLModel best practices for many-to-many relationships
- [ ] Find best practices for FastAPI CORS configuration
- [ ] Research Next.js App Router patterns for task management applications
- [ ] Investigate glassmorphism UI implementation techniques with Tailwind CSS
- [ ] Find optimal patterns for API error handling and validation

### Resolution Summary
- **Decision**: Use SQLModel with explicit join table for Task-Tag many-to-many relationship
- **Rationale**: Provides clear control over the relationship and allows additional fields if needed later
- **Alternatives considered**: Using SQLModel's built-in relationship handling without explicit join table

- **Decision**: Implement comprehensive CORS middleware allowing all origins during development
- **Rationale**: Ensures frontend-backend communication works seamlessly during development
- **Alternatives considered**: Restrictive CORS settings (would complicate development)

- **Decision**: Use Next.js App Router with page-based routing for clear navigation structure
- **Rationale**: Modern Next.js standard with better performance and SEO capabilities
- **Alternatives considered**: Legacy pages router (less flexible for complex applications)

## Phase 1: Design & Contracts

### Data Model (data-model.md)

#### Task Entity
- **id**: Integer (Primary Key, Auto-increment)
- **title**: String (Required, Max 255 characters)
- **description**: String (Optional, Max 1000 characters)
- **is_completed**: Boolean (Default: False)
- **priority**: String (Enum: "Low", "Medium", "High", "Urgent"; Default: "Medium")
- **due_date**: DateTime (Optional)
- **created_at**: DateTime (Auto-generated)
- **updated_at**: DateTime (Auto-generated)
- **relationships**: tags (Many-to-Many with Tag)

#### Tag Entity
- **id**: Integer (Primary Key, Auto-increment)
- **name**: String (Required, Unique, Max 50 characters)
- **color**: String (Hex color code, Default: "#6366f1")
- **relationships**: tasks (Many-to-Many with Task)

#### TaskTagLink Entity (Join Table)
- **task_id**: Integer (Foreign Key to Task.id)
- **tag_id**: Integer (Foreign Key to Tag.id)

### API Contracts

#### Task Endpoints
- **GET /api/tasks/**: Retrieve tasks with optional filtering, searching, and sorting
- **POST /api/tasks/**: Create a new task
- **GET /api/tasks/{task_id}**: Retrieve a specific task
- **PUT /api/tasks/{task_id}**: Update a specific task
- **DELETE /api/tasks/{task_id}**: Delete a specific task

#### Tag Endpoints
- **GET /api/tags/**: Retrieve all tags
- **POST /api/tags/**: Create a new tag
- **GET /api/tags/{tag_id}**: Retrieve a specific tag
- **PUT /api/tags/{tag_id}**: Update a specific tag
- **DELETE /api/tags/{tag_id}**: Delete a specific tag

### Quickstart Guide

1. Clone the repository
2. Set up backend:
   - Install Python 3.13 and UV
   - Install backend dependencies with `uv sync`
   - Set up Neon database and configure .env
   - Run database migrations
   - Start backend with `uvicorn main:app --reload`
3. Set up frontend:
   - Install Node.js 18+
   - Install frontend dependencies with `npm install`
   - Configure .env.local with backend API URL
   - Start frontend with `npm run dev`
4. Access the application:
   - Frontend: http://localhost:3000
   - Backend: http://127.0.0.1:8000
   - API docs: http://127.0.0.1:8000/docs

## Phase 2: Implementation Plan

### Phase 2A: Backend Setup

#### 2A.1 Project Initialization
- [ ] Create backend directory structure
- [ ] Initialize pyproject.toml with required dependencies
- [ ] Set up virtual environment with UV
- [ ] Create initial .env file with database configuration

#### 2A.2 Database Layer
- [ ] Create database models (Task, Tag, TaskTagLink) with SQLModel
- [ ] Implement database session management
- [ ] Create database initialization script
- [ ] Set up database connection pooling

#### 2A.3 API Layer
- [ ] Create FastAPI application instance
- [ ] Implement CORS middleware configuration
- [ ] Create API routers for tasks and tags
- [ ] Implement request/response models with Pydantic
- [ ] Add input validation and error handling

#### 2A.4 Business Logic
- [ ] Implement CRUD operations for Task entity
- [ ] Implement CRUD operations for Tag entity
- [ ] Add filtering, searching, and sorting functionality
- [ ] Implement proper error responses

### Phase 2B: Frontend Setup

#### 2B.1 Project Initialization
- [ ] Create frontend directory structure
- [ ] Initialize package.json with required dependencies
- [ ] Set up Next.js App Router configuration
- [ ] Configure Tailwind CSS for glassmorphism design

#### 2B.2 UI Components
- [ ] Create reusable GlassContainer component
- [ ] Create TaskCard component with glassmorphism effect
- [ ] Create FilterPanel component for filtering and sorting
- [ ] Create TaskForm component for task creation/editing
- [ ] Create responsive layout components

#### 2B.3 API Integration
- [ ] Create API client library with proper error handling
- [ ] Implement all API calls (GET, POST, PUT, DELETE)
- [ ] Add loading and error states to components
- [ ] Implement optimistic updates where appropriate

### Phase 2C: Integration & Testing

#### 2C.1 Feature Integration
- [ ] Integrate backend API with frontend components
- [ ] Implement all Basic 5 features (Add, Delete, Update, View, Mark Complete)
- [ ] Implement all Intermediate features (Priorities, Tags, Search/Filter, Sort)
- [ ] Add glassmorphism UI design throughout the application

#### 2C.2 Testing
- [ ] Test all API endpoints manually
- [ ] Verify data persistence across sessions
- [ ] Test all filtering and sorting functionality
- [ ] Verify responsive design on different screen sizes
- [ ] Test error handling and edge cases

### Phase 2D: Deployment Preparation

#### 2D.1 Local Testing
- [ ] Run backend on port 8000
- [ ] Run frontend on port 3000
- [ ] Verify all features work in local environment
- [ ] Test Network tab for status 200 on all API calls

#### 2D.2 Vercel Deployment
- [ ] Prepare frontend for Vercel deployment
- [ ] Configure environment variables for production
- [ ] Deploy frontend to Vercel
- [ ] Verify deployed application functionality

## Phase 3: Final Steps

### 3.1 Quality Assurance
- [ ] Code review and cleanup
- [ ] Performance optimization
- [ ] Accessibility check
- [ ] Cross-browser compatibility test

### 3.2 Documentation
- [ ] Update README with setup instructions
- [ ] Document API endpoints
- [ ] Create user guide for application features

### 3.3 Demo Preparation
- [ ] Create demo video script
- [ ] Prepare demo scenario walkthrough
- [ ] Record demo video (under 90 seconds)

## Key Decisions

### Database Design
- **Decision**: Use SQLModel with explicit join table for Task-Tag many-to-many relationship
- **Rationale**: Provides flexibility for future enhancements and clear relationship management

### API Design
- **Decision**: RESTful API with comprehensive filtering, searching, and sorting
- **Rationale**: Follows industry standards and provides flexible data retrieval options

### UI Design
- **Decision**: Glassmorphism design with Tailwind CSS
- **Rationale**: Creates modern, visually appealing interface that stands out

### CORS Configuration
- **Decision**: Allow all origins during development with plans to restrict in production
- **Rationale**: Ensures seamless frontend-backend communication during development

## Final Project Structure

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
└── dev_plan.md                 # This document
```

## Testing & Run Instructions

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `uv sync`
3. Set up environment: `cp .env.example .env` and configure values
4. Run the server: `uvicorn main:app --reload --host 127.0.0.1 --port 8000`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Set up environment: `cp .env.local.example .env.local` and configure values
4. Run the development server: `npm run dev`

### Final Verification
1. Backend should be accessible at: http://127.0.0.1:8000
2. Frontend should be accessible at: http://localhost:3000
3. API documentation available at: http://127.0.0.1:8000/docs
4. Verify all features work as specified in the requirements
5. Check Network tab in browser dev tools for status 200 on API calls