# API Reference for GIAIC Hackathon II - Phase II Todo Application

## Overview
This document provides a comprehensive reference for the API endpoints of the Todo application backend built with FastAPI.

## Base URL
All API endpoints are rooted at `http://127.0.0.1:8000/api/` during local development.

## Authentication
This Phase II application does not require authentication for any endpoints.

## Common Headers
- `Content-Type: application/json` for requests with a body
- Responses are in JSON format

## Error Handling
Errors follow the standard FastAPI/Pydantic format:
```json
{
  "detail": "Error message"
}
```

## Endpoints

### Tasks

#### GET /tasks/
Retrieve all tasks with optional filtering, searching, and sorting.

Query Parameters:
- `skip` (int, optional): Number of records to skip (default: 0)
- `limit` (int, optional): Maximum number of records to return (default: 100)
- `completed` (bool, optional): Filter by completion status
- `priority` (str, optional): Filter by priority level (Low, Medium, High, Urgent)
- `tag_id` (int, optional): Filter by tag ID
- `search` (str, optional): Search term for title or description
- `sort_by` (str, optional): Field to sort by (created_at, due_date, priority) (default: created_at)
- `sort_order` (str, optional): Sort order (asc, desc) (default: asc)

Response: Array of Task objects

#### POST /tasks/
Create a new task.

Request Body:
```json
{
  "title": "Task title",
  "description": "Optional description",
  "is_completed": false,
  "priority": "Medium",
  "due_date": "2023-12-31T10:00:00",
  "tag_ids": [1, 2]
}
```

Response: Created Task object

#### GET /tasks/{task_id}
Retrieve a specific task by ID.

Path Parameters:
- `task_id` (int): The ID of the task

Response: Task object

#### PUT /tasks/{task_id}
Update a specific task.

Path Parameters:
- `task_id` (int): The ID of the task

Request Body:
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "is_completed": true,
  "priority": "High",
  "due_date": "2023-12-31T10:00:00",
  "tag_ids": [1, 3]
}
```

Response: Updated Task object

#### DELETE /tasks/{task_id}
Delete a specific task.

Path Parameters:
- `task_id` (int): The ID of the task

Response: Success message

### Tags

#### GET /tags/
Retrieve all tags.

Response: Array of Tag objects

#### POST /tags/
Create a new tag.

Request Body:
```json
{
  "name": "Tag name",
  "color": "#6366f1"
}
```

Response: Created Tag object

#### GET /tags/{tag_id}
Retrieve a specific tag by ID.

Path Parameters:
- `tag_id` (int): The ID of the tag

Response: Tag object

#### PUT /tags/{tag_id}
Update a specific tag.

Path Parameters:
- `tag_id` (int): The ID of the tag

Request Body:
```json
{
  "name": "Updated name",
  "color": "#ef4444"
}
```

Response: Updated Tag object

#### DELETE /tags/{tag_id}
Delete a specific tag.

Path Parameters:
- `tag_id` (int): The ID of the tag

Response: Success message

## Data Models

### Task
- `id` (int): Unique identifier
- `title` (str): Task title (max 255 chars)
- `description` (str, optional): Task description (max 1000 chars)
- `is_completed` (bool): Completion status
- `priority` (str): Priority level (Low, Medium, High, Urgent)
- `due_date` (datetime, optional): Due date and time
- `created_at` (datetime): Creation timestamp
- `updated_at` (datetime): Last update timestamp
- `tag_ids` (list[int]): Associated tag IDs

### Tag
- `id` (int): Unique identifier
- `name` (str): Tag name (max 50 chars, unique)
- `color` (str): Hex color code (default: #6366f1)