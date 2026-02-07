from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
import datetime

# Many-to-many relationship table for tasks and tags
class TaskTagLink(SQLModel, table=True):
    task_id: Optional[int] = Field(default=None, foreign_key="task.id", primary_key=True)
    tag_id: Optional[int] = Field(default=None, foreign_key="tag.id", primary_key=True)


# Base class with common fields for Task
class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = Field(default=None, max_length=1000)
    is_completed: bool = Field(default=False)
    priority: str = Field(default="Medium", max_length=20)  # "Low", "Medium", "High", "Urgent"
    due_date: Optional[datetime.datetime] = Field(default=None)


# Task model for the database table
class Task(TaskBase, table=True):
    id: int = Field(default=None, primary_key=True)
    created_at: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)
    updated_at: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)
    
    # Relationship to tags through the link table
    tags: List["Tag"] = Relationship(back_populates="tasks", link_model=TaskTagLink)


# Base class with common fields for Tag
class TagBase(SQLModel):
    name: str = Field(min_length=1, max_length=50, unique=True)
    color: str = Field(default="#6366f1", max_length=7)  # Hex color code


# Tag model for the database table
class Tag(TagBase, table=True):
    id: int = Field(default=None, primary_key=True)
    
    # Relationship to tasks through the link table
    tasks: List[Task] = Relationship(back_populates="tags", link_model=TaskTagLink)


# Request/response models for API
class TaskRead(TaskBase):
    id: int
    created_at: datetime.datetime
    updated_at: datetime.datetime
    tag_ids: List[int] = []


class TaskCreate(TaskBase):
    tag_ids: List[int] = []


class TaskUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    is_completed: Optional[bool] = None
    priority: Optional[str] = None
    due_date: Optional[datetime.datetime] = None
    tag_ids: Optional[List[int]] = None


class TagRead(TagBase):
    id: int


class TagCreate(TagBase):
    pass


class TagUpdate(SQLModel):
    name: Optional[str] = None
    color: Optional[str] = None