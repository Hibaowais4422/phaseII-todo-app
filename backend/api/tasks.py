from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from typing import List, Optional
import datetime
from database import get_session
from models import Task, TaskCreate, TaskRead, TaskUpdate, TaskTagLink, Tag
from sqlalchemy import case

router = APIRouter()

@router.get("/tasks/", response_model=List[TaskRead])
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
    # Query with relationship loading to access tags
    statement = select(Task)

    # Apply filters
    if completed is not None:
        statement = statement.where(Task.is_completed == completed)
    if priority is not None:
        statement = statement.where(Task.priority == priority)
    if tag_id is not None:
        statement = statement.join(TaskTagLink).where(TaskTagLink.tag_id == tag_id)
    if search is not None:
        # Search in both title and description
        search_condition = Task.title.contains(search)
        # Only add description condition if description column exists and is not None
        if Task.description is not None:
            search_condition = search_condition | Task.description.contains(search)
        statement = statement.where(search_condition)

    # Apply sorting
    if sort_by == "due_date":
        if sort_order == "desc":
            statement = statement.order_by(Task.due_date.desc() if Task.due_date else Task.created_at.desc())
        else:
            statement = statement.order_by(Task.due_date.asc() if Task.due_date else Task.created_at.asc())
    elif sort_by == "priority":
        # Define priority order: Urgent > High > Medium > Low
        priority_case = case(
            (Task.priority == "Urgent", 4),
            (Task.priority == "High", 3),
            (Task.priority == "Medium", 2),
            (Task.priority == "Low", 1),
            else_=0
        )
        if sort_order == "desc":
            statement = statement.order_by(priority_case.desc())
        else:
            statement = statement.order_by(priority_case.asc())
    else:  # Default to created_at
        if sort_order == "desc":
            statement = statement.order_by(Task.created_at.desc())
        else:
            statement = statement.order_by(Task.created_at.asc())

    statement = statement.offset(skip).limit(limit)
    tasks = session.exec(statement).all()

    # Add tag IDs to each task
    result_tasks = []
    for task in tasks:
        # Get tag IDs for this task
        tag_links = session.exec(select(TaskTagLink).where(TaskTagLink.task_id == task.id)).all()
        tag_ids = [link.tag_id for link in tag_links]

        # Create TaskRead object with tag IDs
        task_read = TaskRead(
            id=task.id,
            title=task.title,
            description=task.description,
            is_completed=task.is_completed,
            priority=task.priority,
            due_date=task.due_date,
            created_at=task.created_at,
            updated_at=task.updated_at,
            tag_ids=tag_ids
        )
        result_tasks.append(task_read)

    return result_tasks

@router.post("/tasks/", response_model=TaskRead)
def create_task(task: TaskCreate, session: Session = Depends(get_session)):
    """
    Create a new task
    """
    # Create the task object from the input
    db_task = Task.model_validate(task) if hasattr(Task, 'model_validate') else Task(
        title=task.title,
        description=task.description,
        is_completed=task.is_completed,
        priority=task.priority,
        due_date=task.due_date
    )

    # Add the task to the session and commit to get the ID
    session.add(db_task)
    session.commit()
    session.refresh(db_task)

    # Handle tag associations if provided
    if task.tag_ids:
        # Get the tag objects for the provided IDs
        tags = session.exec(select(Tag).where(Tag.id.in_(task.tag_ids))).all()
        # Associate the tags with the task
        for tag in tags:
            task_tag_link = TaskTagLink(task_id=db_task.id, tag_id=tag.id)
            session.add(task_tag_link)
        session.commit()
        session.refresh(db_task)

    # Get tag IDs for the response
    tag_links = session.exec(select(TaskTagLink).where(TaskTagLink.task_id == db_task.id)).all()
    tag_ids = [link.tag_id for link in tag_links]

    # Create and return the response object
    task_response = TaskRead(
        id=db_task.id,
        title=db_task.title,
        description=db_task.description,
        is_completed=db_task.is_completed,
        priority=db_task.priority,
        due_date=db_task.due_date,
        created_at=db_task.created_at,
        updated_at=db_task.updated_at,
        tag_ids=tag_ids
    )

    return task_response

@router.put("/tasks/{task_id}", response_model=TaskRead)
def update_task(task_id: int, task_update: TaskUpdate, session: Session = Depends(get_session)):
    """
    Update an existing task
    """
    # Get the existing task
    db_task = session.get(Task, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Update the task fields with the provided values
    update_data = task_update.model_dump(exclude_unset=True)
    tag_ids = update_data.pop("tag_ids", None)  # Extract tag_ids if present

    for field, value in update_data.items():
        setattr(db_task, field, value)

    # Update the updated_at timestamp
    db_task.updated_at = datetime.datetime.now()

    session.add(db_task)
    session.commit()
    session.refresh(db_task)

    # Handle tag associations if provided
    if tag_ids is not None:
        # Remove existing tag associations
        existing_links = session.exec(select(TaskTagLink).where(TaskTagLink.task_id == task_id)).all()
        for link in existing_links:
            session.delete(link)

        # Add new tag associations if any
        if tag_ids:
            tags = session.exec(select(Tag).where(Tag.id.in_(tag_ids))).all()
            for tag in tags:
                task_tag_link = TaskTagLink(task_id=db_task.id, tag_id=tag.id)
                session.add(task_tag_link)

        session.commit()
        session.refresh(db_task)

    # Get tag IDs for the response
    tag_links = session.exec(select(TaskTagLink).where(TaskTagLink.task_id == db_task.id)).all()
    tag_ids = [link.tag_id for link in tag_links]

    # Create and return the response object
    task_response = TaskRead(
        id=db_task.id,
        title=db_task.title,
        description=db_task.description,
        is_completed=db_task.is_completed,
        priority=db_task.priority,
        due_date=db_task.due_date,
        created_at=db_task.created_at,
        updated_at=db_task.updated_at,
        tag_ids=tag_ids
    )

    return task_response

@router.delete("/tasks/{task_id}")
def delete_task(task_id: int, session: Session = Depends(get_session)):
    """
    Delete a task
    """
    # Get the existing task
    db_task = session.get(Task, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Remove any tag associations first
    existing_links = session.exec(select(TaskTagLink).where(TaskTagLink.task_id == task_id)).all()
    for link in existing_links:
        session.delete(link)
    
    # Delete the task
    session.delete(db_task)
    session.commit()
    
    return {"message": "Task deleted successfully"}

@router.patch("/tasks/{task_id}", response_model=TaskRead)
def update_task_partial(task_id: int, task_update: TaskUpdate, session: Session = Depends(get_session)):
    """
    Partially update a task (for example, to mark as complete/incomplete)
    """
    # Get the existing task
    db_task = session.get(Task, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Update only the fields that are provided in the request
    update_data = task_update.model_dump(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(db_task, field, value)

    # Update the updated_at timestamp
    db_task.updated_at = datetime.datetime.now()

    session.add(db_task)
    session.commit()
    session.refresh(db_task)

    # Get tag IDs for the response
    tag_links = session.exec(select(TaskTagLink).where(TaskTagLink.task_id == db_task.id)).all()
    tag_ids = [link.tag_id for link in tag_links]

    # Create and return the response object
    task_response = TaskRead(
        id=db_task.id,
        title=db_task.title,
        description=db_task.description,
        is_completed=db_task.is_completed,
        priority=db_task.priority,
        due_date=db_task.due_date,
        created_at=db_task.created_at,
        updated_at=db_task.updated_at,
        tag_ids=tag_ids
    )

    return task_response