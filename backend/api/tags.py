from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import os
from sqlmodel import SQLModel, Field, create_engine, Session, select
from dotenv import load_dotenv
from contextlib import asynccontextmanager

# 1. Load environment variables
# Hum project ke root folder aur current folder dono jagah check kar rahe hain
load_dotenv(dotenv_path="../.env") # Parent folder
load_dotenv() # Local folder

DATABASE_URL = os.getenv("DATABASE_URL")

# Debugging: Terminal mein saaf nazar aaye ke kya ho raha hai
print("\n" + "="*40)
print("🔍 SYSTEM DIAGNOSTICS")
print("="*40)
if not DATABASE_URL:
    print("❌ ERROR: DATABASE_URL not found!")
    print("👉 Solution: Make sure your .env file is in the root 'phase2' folder.")
else:
    print(f"✅ Connection String Loaded: {DATABASE_URL[:30]}...")
print("="*40 + "\n")

# 2. Database Engine Setup
if not DATABASE_URL:
    # Program crash na ho, isliye dummy value (Sirf startup ke liye)
    DATABASE_URL = "sqlite:///fallback.db"

engine = create_engine(DATABASE_URL, echo=False)

class Task(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    content: str
    is_completed: bool = Field(default=False)
    priority: str = Field(default="Medium")

@asynccontextmanager
async def lifespan(app: FastAPI):
    if engine:
        try:
            SQLModel.metadata.create_all(engine)
            print("🚀 [DB] Tables are ready.")
        except Exception as e:
            print(f"❌ [DB] Error creating tables: {e}")
    yield

app = FastAPI(title="Elite Todo API", lifespan=lifespan)

# CORS Fix for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_session():
    with Session(engine) as session:
        yield session

@app.get("/tasks", response_model=List[Task])
async def get_tasks(session: Session = Depends(get_session)):
    return session.exec(select(Task)).all()

@app.post("/tasks", response_model=Task)
async def add_task(task: Task, session: Session = Depends(get_session)):
    session.add(task)
    session.commit()
    session.refresh(task)
    return task

@app.patch("/tasks/{task_id}", response_model=Task)
async def toggle_task(task_id: int, session: Session = Depends(get_session)):
    db_task = session.get(Task, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    db_task.is_completed = not db_task.is_completed
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

@app.delete("/tasks/{task_id}")
async def delete_task(task_id: int, session: Session = Depends(get_session)):
    db_task = session.get(Task, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    session.delete(db_task)
    session.commit()
    return {"status": "success", "message": "Task deleted"}

@app.get("/")
def home():
    return {"status": "online", "message": "Backend connected to Neon DB"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)