# Detailed Specification: GIAIC Hackathon II - Phase II - Full-Stack Web Todo Application

## 1. Project Overview & Phase II Objective

### 1.1 Project Objective
Develop a full-stack web-based Todo application using Next.js (frontend), FastAPI (backend), and Neon Serverless PostgreSQL (database). The application will implement Basic 5 features (Add, Delete, Update, View, Mark Complete) and Intermediate features (Priorities, Tags, Search/Filter, Sort) as specified in the hackathon requirements.

### 1.2 Phase II Requirements
- Full-stack architecture with separate frontend and backend
- No authentication required (simple CRUD operations)
- Persistent data storage using Neon Serverless PostgreSQL
- Glassmorphism UI design with modern aesthetics
- Local development environment (frontend: port 3000, backend: port 8000)
- Vercel deployment for frontend
- All features must work without errors (CORS, fetch, etc.)

## 2. User Stories

### 2.1 Basic Features
- **As a user**, I want to add new tasks so that I can keep track of things I need to do
- **As a user**, I want to view all my tasks so that I can see what needs to be done
- **As a user**, I want to update task details so that I can modify information as needed
- **As a user**, I want to delete tasks so that I can remove completed or irrelevant items
- **As a user**, I want to mark tasks as complete/incomplete so that I can track my progress

### 2.2 Intermediate Features
- **As a user**, I want to assign priorities to tasks (Low, Medium, High, Urgent) so that I can focus on important items
- **As a user**, I want to assign tags to tasks so that I can categorize and group related items
- **As a user**, I want to search for specific tasks by title or description so that I can quickly find what I'm looking for
- **As a user**, I want to filter tasks by priority or tags so that I can focus on specific subsets
- **As a user**, I want to sort tasks by various criteria (due date, priority, creation date) so that I can organize my view

## 3. Database Schema (SQLModel Models)

### 3.1 Task Model
```python
from sqlmodel import SQLModel, Field, Relationship
from typing import Optional
import datetime

class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    is_completed: bool = Field(default=False)
    priority: str = Field(default="Medium", max_length=20)  # "Low", "Medium", "High", "Urgent"
    due_date: Optional[datetime.datetime] = Field(default=None)

class Task(TaskBase, table=True):
    id: int = Field(default=None, primary_key=True)
    created_at: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)
    updated_at: datetime.datetime = Field(default_factory=datetime.datetime.utcnow, nullable=False)
    
    # Relationships
    tags: list["Tag"] = Relationship(back_populates="tasks", link_model="TaskTagLink")

class TaskCreate(TaskBase):
    pass

class TaskRead(TaskBase):
    id: int
    created_at: datetime.datetime
    updated_at: datetime.datetime
    tag_ids: list[int] = []

class TaskUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    is_completed: Optional[bool] = None
    priority: Optional[str] = None
    due_date: Optional[datetime.datetime] = None
    tag_ids: Optional[list[int]] = None
```

### 3.2 Tag Model
```python
from sqlmodel import SQLModel, Field, Relationship
from typing import Optional

class TagBase(SQLModel):
    name: str = Field(min_length=1, max_length=50, unique=True)
    color: str = Field(default="#6366f1", max_length=7)  # Hex color code

class Tag(TagBase, table=True):
    id: int = Field(default=None, primary_key=True)
    
    # Relationship
    tasks: list["Task"] = Relationship(back_populates="tags", link_model="TaskTagLink")

class TagCreate(TagBase):
    pass

class TagRead(TagBase):
    id: int

class TagUpdate(SQLModel):
    name: Optional[str] = None
    color: Optional[str] = None
```

### 3.3 Task-Tag Link Model (Many-to-Many Relationship)
```python
from sqlmodel import SQLModel, Field
from typing import Optional

class TaskTagLink(SQLModel, table=True):
    task_id: Optional[int] = Field(default=None, foreign_key="task.id", primary_key=True)
    tag_id: Optional[int] = Field(default=None, foreign_key="tag.id", primary_key=True)
```

## 4. API Endpoints (FastAPI Routes)

### 4.1 Task Endpoints
```python
from fastapi import FastAPI, Depends, HTTPException
from typing import List
from sqlmodel import Session, select
from db import get_session
from models import Task, TaskCreate, TaskRead, TaskUpdate

@app.get("/api/tasks/", response_model=List[TaskRead])
def read_tasks(
    skip: int = 0, 
    limit: int = 100, 
    session: Session = Depends(get_session),
    completed: Optional[bool] = None,
    priority: Optional[str] = None,
    tag_id: Optional[int] = None,
    search: Optional[str] = None,
    sort_by: Optional[str] = "created_at",  # created_at, due_date, priority
    sort_order: Optional[str] = "asc"  # asc, desc
):
    """
    Retrieve tasks with optional filtering, searching, and sorting
    """
    statement = select(Task)
    
    # Apply filters
    if completed is not None:
        statement = statement.where(Task.is_completed == completed)
    if priority is not None:
        statement = statement.where(Task.priority == priority)
    if tag_id is not None:
        statement = statement.join(TaskTagLink).where(TaskTagLink.tag_id == tag_id)
    if search is not None:
        statement = statement.where(Task.title.contains(search) | Task.description.contains(search))
    
    # Apply sorting
    if sort_by == "due_date":
        statement = statement.order_by(Task.due_date.desc() if sort_order == "desc" else Task.due_date.asc())
    elif sort_by == "priority":
        # Define priority order: Urgent > High > Medium > Low
        priority_order = {"Urgent": 4, "High": 3, "Medium": 2, "Low": 1}
        statement = statement.order_by(
            case(priority_order, value=Task.priority).desc() if sort_order == "desc" 
            else case(priority_order, value=Task.priority).asc()
        )
    else:  # Default to created_at
        statement = statement.order_by(Task.created_at.desc() if sort_order == "desc" else Task.created_at.asc())
    
    statement = statement.offset(skip).limit(limit)
    tasks = session.exec(statement).all()
    
    # Add tag IDs to each task
    for task in tasks:
        task.tag_ids = [tag.id for tag in task.tags]
    
    return tasks

@app.post("/api/tasks/", response_model=TaskRead)
def create_task(task: TaskCreate, session: Session = Depends(get_session)):
    """
    Create a new task
    """
    db_task = Task.model_validate(task)
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    
    # Add tag IDs to the response
    db_task.tag_ids = []
    return db_task

@app.get("/api/tasks/{task_id}", response_model=TaskRead)
def read_task(task_id: int, session: Session = Depends(get_session)):
    """
    Get a specific task by ID
    """
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Add tag IDs to the response
    task.tag_ids = [tag.id for tag in task.tags]
    return task

@app.put("/api/tasks/{task_id}", response_model=TaskRead)
def update_task(task_id: int, task_update: TaskUpdate, session: Session = Depends(get_session)):
    """
    Update a specific task
    """
    db_task = session.get(Task, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Update task fields
    update_data = task_update.model_dump(exclude_unset=True)
    tag_ids = update_data.pop("tag_ids", None)
    
    for field, value in update_data.items():
        setattr(db_task, field, value)
    
    # Update relationships if tag_ids provided
    if tag_ids is not None:
        # Clear existing tags
        db_task.tags.clear()
        
        # Add new tags
        if tag_ids:
            from models import Tag
            tags = session.exec(select(Tag).where(Tag.id.in_(tag_ids))).all()
            db_task.tags.extend(tags)
    
    db_task.updated_at = datetime.datetime.utcnow()
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    
    # Add tag IDs to the response
    db_task.tag_ids = [tag.id for tag in db_task.tags]
    return db_task

@app.delete("/api/tasks/{task_id}")
def delete_task(task_id: int, session: Session = Depends(get_session)):
    """
    Delete a specific task
    """
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    session.delete(task)
    session.commit()
    return {"message": "Task deleted successfully"}
```

### 4.2 Tag Endpoints
```python
@app.get("/api/tags/", response_model=List[TagRead])
def read_tags(session: Session = Depends(get_session)):
    """
    Retrieve all tags
    """
    tags = session.exec(select(Tag)).all()
    return tags

@app.post("/api/tags/", response_model=TagRead)
def create_tag(tag: TagCreate, session: Session = Depends(get_session)):
    """
    Create a new tag
    """
    db_tag = Tag.model_validate(tag)
    session.add(db_tag)
    session.commit()
    session.refresh(db_tag)
    return db_tag

@app.get("/api/tags/{tag_id}", response_model=TagRead)
def read_tag(tag_id: int, session: Session = Depends(get_session)):
    """
    Get a specific tag by ID
    """
    tag = session.get(Tag, tag_id)
    if not tag:
        raise HTTPException(status_code=404, detail="Tag not found")
    return tag

@app.put("/api/tags/{tag_id}", response_model=TagRead)
def update_tag(tag_id: int, tag_update: TagUpdate, session: Session = Depends(get_session)):
    """
    Update a specific tag
    """
    db_tag = session.get(Tag, tag_id)
    if not db_tag:
        raise HTTPException(status_code=404, detail="Tag not found")
    
    update_data = tag_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_tag, field, value)
    
    session.add(db_tag)
    session.commit()
    session.refresh(db_tag)
    return db_tag

@app.delete("/api/tags/{tag_id}")
def delete_tag(tag_id: int, session: Session = Depends(get_session)):
    """
    Delete a specific tag
    """
    tag = session.get(Tag, tag_id)
    if not tag:
        raise HTTPException(status_code=404, detail="Tag not found")
    
    session.delete(tag)
    session.commit()
    return {"message": "Tag deleted successfully"}
```

## 5. Frontend Pages/Components (Next.js App Router)

### 5.1 Page Structure
```
app/
├── layout.tsx          # Root layout with glassmorphism design
├── page.tsx            # Dashboard/home page
├── tasks/
│   ├── page.tsx        # Task list page
│   ├── [id]/           # Individual task page
│   │   └── page.tsx
│   └── new/            # Create new task page
│       └── page.tsx
├── tags/
│   ├── page.tsx        # Manage tags page
│   └── [id]/
│       └── page.tsx
└── globals.css         # Global styles with glassmorphism effects
```

### 5.2 Component Structure
```
components/
├── TaskCard.tsx        # Individual task card with glassmorphism effect
├── TaskForm.tsx        # Form for creating/updating tasks
├── FilterPanel.tsx     # Panel for filtering and sorting tasks
├── GlassContainer.tsx  # Reusable glassmorphism container component
├── Navbar.tsx          # Navigation bar component
└── Footer.tsx          # Footer component
```

### 5.3 Dashboard Page (app/page.tsx)
```tsx
import GlassContainer from '@/components/GlassContainer';
import TaskCard from '@/components/TaskCard';
import FilterPanel from '@/components/FilterPanel';
import { getAllTasks } from '@/lib/api';

export default async function DashboardPage() {
  const tasks = await getAllTasks();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4 md:p-8">
      <GlassContainer className="p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Todo Dashboard</h1>
        <p className="text-gray-600">Manage your tasks efficiently</p>
      </GlassContainer>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <GlassContainer className="p-4">
            <FilterPanel />
          </GlassContainer>
        </div>
        
        <div className="lg:col-span-3">
          <GlassContainer className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </GlassContainer>
        </div>
      </div>
    </div>
  );
}
```

### 5.4 Task List Page (app/tasks/page.tsx)
```tsx
import GlassContainer from '@/components/GlassContainer';
import TaskCard from '@/components/TaskCard';
import FilterPanel from '@/components/FilterPanel';
import { getAllTasks } from '@/lib/api';

export default async function TasksPage({
  searchParams,
}: {
  searchParams?: {
    completed?: string;
    priority?: string;
    tag?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  };
}) {
  const { completed, priority, tag, search, sortBy, sortOrder } = searchParams || {};
  
  const tasks = await getAllTasks({
    completed: completed ? completed === 'true' : undefined,
    priority,
    tagId: tag ? parseInt(tag) : undefined,
    search,
    sortBy,
    sortOrder,
  });
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4 md:p-8">
      <GlassContainer className="p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">All Tasks</h1>
        <p className="text-gray-600">Manage your complete task list</p>
      </GlassContainer>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <GlassContainer className="p-4">
            <FilterPanel />
          </GlassContainer>
        </div>
        
        <div className="lg:col-span-3">
          <GlassContainer className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </GlassContainer>
        </div>
      </div>
    </div>
  );
}
```

### 5.5 Task Form Component (components/TaskForm.tsx)
```tsx
'use client';

import { useState, useEffect } from 'react';
import { Task, Tag } from '@/types';
import { getAllTags, createTask, updateTask } from '@/lib/api';

interface TaskFormProps {
  task?: Task;
  onSubmit: () => void;
}

export default function TaskForm({ task, onSubmit }: TaskFormProps) {
  const isEditing = !!task;
  
  const [formData, setFormData] = useState<Omit<Task, 'id' | 'created_at' | 'updated_at'>>({
    title: '',
    description: '',
    is_completed: false,
    priority: 'Medium',
    due_date: null,
    tag_ids: [],
  });
  
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEditing && task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        is_completed: task.is_completed,
        priority: task.priority,
        due_date: task.due_date,
        tag_ids: task.tag_ids,
      });
    }
    
    // Load available tags
    const fetchTags = async () => {
      try {
        const tags = await getAllTags();
        setAvailableTags(tags);
      } catch (err) {
        setError('Failed to load tags');
        console.error(err);
      }
    };
    
    fetchTags();
  }, [isEditing, task]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'is_completed' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleTagChange = (tagId: number, checked: boolean) => {
    setFormData(prev => {
      const newTagIds = checked
        ? [...prev.tag_ids, tagId]
        : prev.tag_ids.filter(id => id !== tagId);
      return { ...prev, tag_ids: newTagIds };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      if (isEditing && task) {
        await updateTask(task.id, formData);
      } else {
        await createTask(formData);
      }
      onSubmit();
    } catch (err) {
      setError('Failed to save task');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>}
      
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description || ''}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
        
        <div>
          <label htmlFor="due_date" className="block text-sm font-medium text-gray-700 mb-1">
            Due Date
          </label>
          <input
            type="date"
            id="due_date"
            name="due_date"
            value={formData.due_date || ''}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
      </div>
      
      <div className="flex items-center">
        <input
          type="checkbox"
          id="is_completed"
          name="is_completed"
          checked={formData.is_completed}
          onChange={handleChange}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="is_completed" className="ml-2 block text-sm text-gray-700">
          Mark as Complete
        </label>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tags
        </label>
        <div className="flex flex-wrap gap-2">
          {availableTags.map(tag => (
            <label key={tag.id} className="inline-flex items-center">
              <input
                type="checkbox"
                checked={formData.tag_ids.includes(tag.id)}
                onChange={(e) => handleTagChange(tag.id, e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
              <span className="ml-1 text-sm" style={{ color: tag.color }}>
                {tag.name}
              </span>
            </label>
          ))}
        </div>
      </div>
      
      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onSubmit}
          className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : isEditing ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
}
```

## 6. Glassmorphism UI Guidelines

### 6.1 Glassmorphism Effects
- Background: `rgba(255, 255, 255, 0.25)` with backdrop-filter: blur(10px)
- Border: `rgba(255, 255, 255, 0.18)` solid 1px
- Shadow: `0 8px 32px 0 rgba(31, 38, 135, 0.37)`
- Gradient backgrounds: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`

### 6.2 Glass Container Component (components/GlassContainer.tsx)
```tsx
import clsx from 'clsx';

interface GlassContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassContainer({ children, className }: GlassContainerProps) {
  return (
    <div 
      className={clsx(
        'bg-white bg-opacity-25 backdrop-blur-lg border border-white border-opacity-20 rounded-xl shadow-lg',
        className
      )}
    >
      {children}
    </div>
  );
}
```

### 6.3 Global Styles (app/globals.css)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-start-rgb: 214, 219, 220;
  --background-end-rgb: 255, 255, 255;
}

@media (prefers-color-scheme: dark) {
  :root {
    --foreground-rgb: 255, 255, 255;
    --background-start-rgb: 0, 0, 0;
    --background-end-rgb: 0, 0, 0;
  }
}

body {
  color: rgb(var(--foreground-rgb));
  background: linear-gradient(
      to bottom right,
      transparent,
      rgba(125, 125, 125, 0.1)
    ),
    linear-gradient(
      to bottom right,
      rgb(var(--background-start-rgb)),
      rgb(var(--background-end-rgb))
    );
}

/* Glassmorphism utility classes */
.glass {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  border-radius: 10px;
}

.glass-card {
  @apply glass p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl;
}

/* Custom scrollbar for glass containers */
.glass::-webkit-scrollbar {
  width: 8px;
}

.glass::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.glass::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

.glass::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
```

## 7. Fetch/API Call Examples with CORS Fix

### 7.1 API Client Library (lib/api.ts)
```ts
// Base API URL - configurable for different environments
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000';

// Configure fetch with proper headers and error handling
async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };
  
  try {
    const response = await fetch(url, config);
    
    // Handle different response statuses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Network response was not ok' }));
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
    }
    
    // Handle empty responses (DELETE operations)
    if (response.status === 204) {
      return {} as T;
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API request failed: ${url}`, error);
    throw error;
  }
}

// Task API functions
export async function getAllTasks(params?: {
  completed?: boolean;
  priority?: string;
  tagId?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: string;
}): Promise<Task[]> {
  const queryParams = new URLSearchParams();
  
  if (params?.completed !== undefined) queryParams.append('completed', params.completed.toString());
  if (params?.priority) queryParams.append('priority', params.priority);
  if (params?.tagId) queryParams.append('tag_id', params.tagId.toString());
  if (params?.search) queryParams.append('search', params.search);
  if (params?.sortBy) queryParams.append('sort_by', params.sortBy);
  if (params?.sortOrder) queryParams.append('sort_order', params.sortOrder);
  
  const queryString = queryParams.toString();
  const endpoint = `/api/tasks/${queryString ? '?' + queryString : ''}`;
  
  return apiRequest<Task[]>(endpoint);
}

export async function getTaskById(id: number): Promise<Task> {
  return apiRequest<Task>(`/api/tasks/${id}`);
}

export async function createTask(task: Omit<Task, 'id' | 'created_at' | 'updated_at'>): Promise<Task> {
  return apiRequest<Task>('/api/tasks/', {
    method: 'POST',
    body: JSON.stringify(task),
  });
}

export async function updateTask(id: number, task: Partial<Task>): Promise<Task> {
  return apiRequest<Task>(`/api/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(task),
  });
}

export async function deleteTask(id: number): Promise<void> {
  await apiRequest(`/api/tasks/${id}`, {
    method: 'DELETE',
  });
}

// Tag API functions
export async function getAllTags(): Promise<Tag[]> {
  return apiRequest<Tag[]>('/api/tags/');
}

export async function getTagById(id: number): Promise<Tag> {
  return apiRequest<Tag>(`/api/tags/${id}`);
}

export async function createTag(tag: Omit<Tag, 'id'>): Promise<Tag> {
  return apiRequest<Tag>('/api/tags/', {
    method: 'POST',
    body: JSON.stringify(tag),
  });
}

export async function updateTag(id: number, tag: Partial<Tag>): Promise<Tag> {
  return apiRequest<Tag>(`/api/tags/${id}`, {
    method: 'PUT',
    body: JSON.stringify(tag),
  });
}

export async function deleteTag(id: number): Promise<void> {
  await apiRequest(`/api/tags/${id}`, {
    method: 'DELETE',
  });
}
```

### 7.2 Backend CORS Configuration (main.py)
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Todo API", version="1.0.0")

# CORS middleware configuration to allow frontend-backend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins during development
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allow all headers
    # Expose headers for client-side access
    expose_headers=["Access-Control-Allow-Origin"]
)

# Your API routes go here...
```

## 8. Input Validation & Error Handling

### 8.1 Backend Validation (models.py)
```python
from sqlmodel import SQLModel, Field
from typing import Optional
import datetime
from pydantic import validator

class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    is_completed: bool = Field(default=False)
    priority: str = Field(default="Medium", max_length=20)  # Validated in the API
    due_date: Optional[datetime.datetime] = Field(default=None)

    @validator('priority')
    def validate_priority(cls, v):
        valid_priorities = ["Low", "Medium", "High", "Urgent"]
        if v not in valid_priorities:
            raise ValueError(f'Priority must be one of {valid_priorities}')
        return v

    @validator('due_date')
    def validate_due_date(cls, v):
        if v and v < datetime.datetime.utcnow():
            raise ValueError('Due date cannot be in the past')
        return v
```

### 8.2 Frontend Validation (components/TaskForm.tsx)
```tsx
// Already implemented in the TaskForm component above with:
// - Required field validation (title)
// - Client-side error display
// - Proper form submission handling
```

## 9. Run & Deploy Instructions

### 9.1 Local Development Setup

#### Backend Setup (FastAPI)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies using UV:
   ```bash
   uv pip install -r requirements.txt
   # Or if using Poetry as defined in pyproject.toml:
   poetry install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your Neon database connection string
   ```

4. Run database migrations:
   ```bash
   python -m alembic upgrade head
   ```

5. Start the backend server:
   ```bash
   uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```
   
   The backend will be available at http://127.0.0.1:8000

#### Frontend Setup (Next.js)
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your backend API URL
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```
   
   The frontend will be available at http://localhost:3000

### 9.2 Production Deployment

#### Backend Deployment
The backend should be deployed to a cloud service that supports Python applications (e.g., Heroku, AWS, Google Cloud).

#### Frontend Deployment to Vercel
1. Commit your code to a Git repository
2. Connect your repository to Vercel:
   - Go to https://vercel.com
   - Import your Git repository
   - Configure the build settings:
     - Framework Preset: Next.js
     - Build Command: `npm run build` (or `pnpm build`)
     - Output Directory: `out` (default for Next.js)
   - Add environment variables:
     - `NEXT_PUBLIC_API_BASE_URL`: Your production backend URL
3. Deploy

### 9.3 Environment Configuration

#### Backend (.env)
```env
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/todo_db?sslmode=require
BACKEND_CORS_ORIGINS=["http://localhost:3000", "http://127.0.0.1:3000", "https://your-frontend.vercel.app"]
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
# For production deployment, change to your backend production URL
```

## 10. Acceptance Criteria

### 10.1 Functional Requirements
- [ ] Users can add new tasks with title, description, priority, and tags
- [ ] Users can view all tasks in a list format
- [ ] Users can update task details (title, description, status, priority)
- [ ] Users can delete tasks permanently
- [ ] Users can mark tasks as complete/incomplete
- [ ] Users can assign multiple tags to tasks
- [ ] Users can filter tasks by priority level
- [ ] Users can filter tasks by assigned tags
- [ ] Users can search for tasks by title or description
- [ ] Users can sort tasks by creation date, due date, or priority
- [ ] All data persists in the Neon database between sessions

### 10.2 UI/UX Requirements
- [ ] Glassmorphism design is implemented consistently across all pages
- [ ] UI is responsive and works on mobile, tablet, and desktop
- [ ] Visual feedback is provided for all user actions
- [ ] Loading states are shown during API requests
- [ ] Error messages are displayed appropriately

### 10.3 Technical Requirements
- [ ] Backend runs on port 8000 locally
- [ ] Frontend runs on port 3000 locally
- [ ] CORS is properly configured to allow frontend-backend communication
- [ ] API endpoints follow RESTful conventions
- [ ] Input validation is implemented on both frontend and backend
- [ ] Error handling is implemented appropriately
- [ ] Frontend successfully deploys to Vercel

### 10.4 Performance Requirements
- [ ] Page load time is under 3 seconds
- [ ] API responses are returned within 1 second
- [ ] Search operations return results within 500ms
- [ ] Application remains responsive during all operations

### 10.5 Deployment Requirements
- [ ] Local development environment works as specified
- [ ] Frontend successfully deploys to Vercel
- [ ] All features work in the deployed environment
- [ ] Database connection works in both local and production environments