# # # # # from fastapi import FastAPI, Depends, HTTPException
# # # # # from fastapi.middleware.cors import CORSMiddleware
# # # # # from typing import List, Optional
# # # # # import os
# # # # # import time
# # # # # import sys
# # # # # from sqlmodel import SQLModel, Field, create_engine, Session, select
# # # # # from dotenv import load_dotenv
# # # # # from contextlib import asynccontextmanager

# # # # # # Path Fix: Add the root directory to path so it can find .env
# # # # # sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

# # # # # # Load .env - checking multiple levels
# # # # # load_dotenv() 
# # # # # load_dotenv(dotenv_path="../../.env")

# # # # # DATABASE_URL = os.getenv("DATABASE_URL")

# # # # # # Debugging diagnostics
# # # # # print("\n" + "="*40)
# # # # # print("🔍 SYSTEM DIAGNOSTICS")
# # # # # print("="*40)
# # # # # if not DATABASE_URL:
# # # # #     print("❌ ERROR: DATABASE_URL not found!")
# # # # # else:
# # # # #     print(f"✅ DB URL Detected")
# # # # # print("="*40 + "\n")

# # # # # if DATABASE_URL:
# # # # #     # pool_pre_ping=True handles connection drops automatically
# # # # #     # added pool_size and max_overflow for better performance/speed
# # # # #     engine = create_engine(
# # # # #         DATABASE_URL, 
# # # # #         pool_pre_ping=True, 
# # # # #         pool_size=10, 
# # # # #         max_overflow=20,
# # # # #         connect_args={"sslmode": "require"}
# # # # #     )
# # # # # else:
# # # # #     engine = None

# # # # # class Task(SQLModel, table=True):
# # # # #     id: Optional[int] = Field(default=None, primary_key=True)
# # # # #     content: str
# # # # #     is_completed: bool = Field(default=False)
# # # # #     priority: str = Field(default="Medium")

# # # # # @asynccontextmanager
# # # # # async def lifespan(app: FastAPI):
# # # # #     if engine:
# # # # #         try:
# # # # #             SQLModel.metadata.create_all(engine)
# # # # #             print("🚀 [DB] Ready and Tables Verified")
# # # # #         except Exception as e:
# # # # #             print(f"❌ [DB] Error: {e}")
# # # # #     yield

# # # # # app = FastAPI(lifespan=lifespan)

# # # # # # CORS Middleware (Crucial for Frontend connection)
# # # # # app.add_middleware(
# # # # #     CORSMiddleware,
# # # # #     allow_origins=["*"],
# # # # #     allow_credentials=True,
# # # # #     allow_methods=["*"],
# # # # #     allow_headers=["*"],
# # # # # )

# # # # # def get_session():
# # # # #     with Session(engine) as session:
# # # # #         yield session

# # # # # # --- API ROUTES ---

# # # # # @app.get("/")
# # # # # def home():
# # # # #     return {
# # # # #         "status": "online", 
# # # # #         "message": "Backend is running!",
# # # # #         "endpoints": ["/tasks (GET)", "/tasks (POST)", "/tasks/{id} (DELETE/PATCH)"]
# # # # #     }

# # # # # # 1. READ ALL TASKS
# # # # # @app.get("/tasks", response_model=List[Task])
# # # # # async def get_tasks(session: Session = Depends(get_session)):
# # # # #     try:
# # # # #         return session.exec(select(Task)).all()
# # # # #     except Exception as e:
# # # # #         print(f"Fetch Error: {e}")
# # # # #         raise HTTPException(status_code=500, detail="Database fetch failed")

# # # # # # 2. CREATE NEW TASK
# # # # # @app.post("/tasks", response_model=Task)
# # # # # async def create_task(task: Task, session: Session = Depends(get_session)):
# # # # #     try:
# # # # #         session.add(task)
# # # # #         session.commit()
# # # # #         session.refresh(task)
# # # # #         return task
# # # # #     except Exception as e:
# # # # #         session.rollback()
# # # # #         print(f"Create Error: {e}")
# # # # #         raise HTTPException(status_code=500, detail=str(e))

# # # # # # 3. DELETE TASK
# # # # # @app.delete("/tasks/{task_id}")
# # # # # async def delete_task(task_id: int, session: Session = Depends(get_session)):
# # # # #     try:
# # # # #         task = session.get(Task, task_id)
# # # # #         if not task:
# # # # #             raise HTTPException(status_code=404, detail="Task not found")
# # # # #         session.delete(task)
# # # # #         session.commit()
# # # # #         return {"status": "success", "message": f"Task {task_id} deleted"}
# # # # #     except Exception as e:
# # # # #         session.rollback()
# # # # #         raise HTTPException(status_code=500, detail=str(e))

# # # # # # 4. TOGGLE COMPLETE
# # # # # @app.patch("/tasks/{task_id}")
# # # # # async def toggle_task(task_id: int, session: Session = Depends(get_session)):
# # # # #     try:
# # # # #         task = session.get(Task, task_id)
# # # # #         if not task:
# # # # #             raise HTTPException(status_code=404, detail="Task not found")
# # # # #         task.is_completed = not task.is_completed
# # # # #         session.add(task)
# # # # #         session.commit()
# # # # #         session.refresh(task)
# # # # #         return task
# # # # #     except Exception as e:
# # # # #         session.rollback()
# # # # #         raise HTTPException(status_code=500, detail=str(e))

# # # # # if __name__ == "__main__":
# # # # #     import uvicorn
# # # # #     uvicorn.run(app, host="127.0.0.1", port=8000)

# # # # from fastapi import FastAPI, Depends, HTTPException
# # # # from fastapi.middleware.cors import CORSMiddleware
# # # # from typing import List, Optional
# # # # import os
# # # # from sqlmodel import SQLModel, Field, create_engine, Session, select
# # # # from dotenv import load_dotenv
# # # # from contextlib import asynccontextmanager

# # # # # .env file load karna (Jo phase2 root folder mein hai)
# # # # load_dotenv(dotenv_path="../.env")
# # # # DATABASE_URL = os.getenv("DATABASE_URL")

# # # # # --- DATABASE ENGINE SETUP ---
# # # # engine = None
# # # # if DATABASE_URL:
# # # #     engine = create_engine(
# # # #         DATABASE_URL,
# # # #         pool_pre_ping=True,
# # # #         connect_args={"sslmode": "require"}
# # # #     )

# # # # # --- DATA MODEL ---
# # # # class Task(SQLModel, table=True):
# # # #     id: Optional[int] = Field(default=None, primary_key=True)
# # # #     content: str
# # # #     is_completed: bool = Field(default=False)
# # # #     priority: str = Field(default="Medium")

# # # # # --- APP LIFESPAN (Startup logic) ---
# # # # @asynccontextmanager
# # # # async def lifespan(app: FastAPI):
# # # #     if engine:
# # # #         try:
# # # #             # Tables create ya verify karna
# # # #             SQLModel.metadata.create_all(engine)
# # # #             print("🚀 [DB] Database Tables are Ready!")
# # # #         except Exception as e:
# # # #             print(f"❌ [DB] Startup Error: {e}")
# # # #     yield

# # # # app = FastAPI(title="TaskMaster Pro API", lifespan=lifespan)

# # # # # --- CORS CONFIGURATION (Frontend Connection Fix) ---
# # # # app.add_middleware(
# # # #     CORSMiddleware,
# # # #     allow_origins=["*"], # Frontend requests allow karne ke liye
# # # #     allow_credentials=True,
# # # #     allow_methods=["*"], # GET, POST, DELETE sab allow hain
# # # #     allow_headers=["*"],
# # # # )

# # # # # Dependency to get DB session
# # # # def get_session():
# # # #     with Session(engine) as session:
# # # #         yield session

# # # # # --- API ROUTES ---

# # # # @app.get("/")
# # # # def home():
# # # #     return {"status": "online", "message": "Backend is running successfully!"}

# # # # # 1. GET ALL TASKS (Sare tasks read karna)
# # # # @app.get("/tasks", response_model=List[Task])
# # # # def get_tasks(session: Session = Depends(get_session)):
# # # #     try:
# # # #         statement = select(Task)
# # # #         results = session.exec(statement).all()
# # # #         return results
# # # #     except Exception as e:
# # # #         print(f"Fetch Error: {e}")
# # # #         return []

# # # # # 2. CREATE TASK (Naya task save karna - Fixed 405 Error)
# # # # @app.post("/tasks", response_model=Task)
# # # # def create_task(task: Task, session: Session = Depends(get_session)):
# # # #     try:
# # # #         session.add(task)
# # # #         session.commit()
# # # #         session.refresh(task)
# # # #         return task
# # # #     except Exception as e:
# # # #         session.rollback()
# # # #         print(f"Create Error: {e}")
# # # #         raise HTTPException(status_code=500, detail="Database error while saving task")

# # # # # 3. DELETE TASK (Task delete karna)
# # # # @app.delete("/tasks/{task_id}")
# # # # def delete_task(task_id: int, session: Session = Depends(get_session)):
# # # #     try:
# # # #         task = session.get(Task, task_id)
# # # #         if not task:
# # # #             raise HTTPException(status_code=404, detail="Task not found")
# # # #         session.delete(task)
# # # #         session.commit()
# # # #         return {"status": "deleted", "id": task_id}
# # # #     except Exception as e:
# # # #         session.rollback()
# # # #         print(f"Delete Error: {e}")
# # # #         raise HTTPException(status_code=500, detail="Error while deleting task")

# # # # # 4. UPDATE TASK STATUS (Toggle Complete)
# # # # @app.patch("/tasks/{task_id}")
# # # # def toggle_task(task_id: int, session: Session = Depends(get_session)):
# # # #     task = session.get(Task, task_id)
# # # #     if not task:
# # # #         raise HTTPException(status_code=404, detail="Task not found")
# # # #     task.is_completed = not task.is_completed
# # # #     session.add(task)
# # # #     session.commit()
# # # #     session.refresh(task)
# # # #     return task

# # # # if __name__ == "__main__":
# # # #     import uvicorn
# # # #     # Localhost stability fix
# # # #     uvicorn.run(app, host="127.0.0.1", port=8000)
# # # from fastapi import FastAPI, Depends, HTTPException, status
# # # from fastapi.middleware.cors import CORSMiddleware
# # # from sqlmodel import SQLModel, Session, select, Field, create_engine
# # # from typing import List, Optional
# # # import os
# # # from dotenv import load_dotenv
# # # from passlib.context import CryptContext
# # # from datetime import datetime, timedelta
# # # from jose import JWTError, jwt
# # # from contextlib import asynccontextmanager

# # # # .env file load karna (Jo phase2 root folder mein hai)
# # # load_dotenv(dotenv_path="../.env")
# # # DATABASE_URL = os.getenv("DATABASE_URL")

# # # # --- AUTH CONFIGURATION ---
# # # SECRET_KEY = os.getenv("SECRET_KEY", "GIAIC_HACKATHON_SUPER_SECRET_KEY")
# # # ALGORITHM = "HS256"
# # # ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 # 1 Din ka session

# # # pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# # # # --- DATABASE ENGINE SETUP ---
# # # engine = None
# # # if DATABASE_URL:
# # #     engine = create_engine(
# # #         DATABASE_URL,
# # #         pool_pre_ping=True,
# # #         connect_args={"sslmode": "require"}
# # #     )

# # # # --- MODELS ---
# # # class User(SQLModel, table=True):
# # #     id: Optional[int] = Field(default=None, primary_key=True)
# # #     username: str = Field(unique=True, index=True)
# # #     hashed_password: str

# # # class Task(SQLModel, table=True):
# # #     id: Optional[int] = Field(default=None, primary_key=True)
# # #     content: str
# # #     is_completed: bool = Field(default=False)
# # #     priority: str = Field(default="Medium")
# # #     user_id: Optional[int] = Field(default=None, foreign_key="user.id")

# # # # --- APP LIFESPAN ---
# # # @asynccontextmanager
# # # async def lifespan(app: FastAPI):
# # #     if engine:
# # #         try:
# # #             SQLModel.metadata.create_all(engine)
# # #             print("🚀 [DB] User & Task Tables are Ready!")
# # #         except Exception as e:
# # #             print(f"❌ [DB] Startup Error: {e}")
# # #     yield

# # # app = FastAPI(title="TaskMaster Pro API", lifespan=lifespan)

# # # # --- CORS ---
# # # app.add_middleware(
# # #     CORSMiddleware,
# # #     allow_origins=["*"],
# # #     allow_credentials=True,
# # #     allow_methods=["*"],
# # #     allow_headers=["*"],
# # # )

# # # # Dependency
# # # def get_session():
# # #     with Session(engine) as session:
# # #         yield session

# # # # --- AUTH HELPERS ---
# # # def get_password_hash(password):
# # #     return pwd_context.hash(password)

# # # def verify_password(plain_password, hashed_password):
# # #     return pwd_context.verify(plain_password, hashed_password)

# # # def create_access_token(data: dict):
# # #     to_encode = data.copy()
# # #     expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
# # #     to_encode.update({"exp": expire})
# # #     return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# # # # --- ROUTES ---

# # # @app.get("/")
# # # def home():
# # #     return {"status": "online", "message": "Auth-enabled Backend is running!"}

# # # # 1. AUTH: REGISTER
# # # @app.post("/register")
# # # def register(user_data: User, session: Session = Depends(get_session)):
# # #     existing = session.exec(select(User).where(User.username == user_data.username)).first()
# # #     if existing:
# # #         raise HTTPException(status_code=400, detail="Username already exists")
    
# # #     hashed = get_password_hash(user_data.hashed_password)
# # #     new_user = User(username=user_data.username, hashed_password=hashed)
# # #     session.add(new_user)
# # #     session.commit()
# # #     session.refresh(new_user)
# # #     return {"message": "User registered successfully"}

# # # # 2. AUTH: LOGIN (TOKEN GENERATION)
# # # @app.post("/token")
# # # def login(user_data: User, session: Session = Depends(get_session)):
# # #     db_user = session.exec(select(User).where(User.username == user_data.username)).first()
# # #     if not db_user or not verify_password(user_data.hashed_password, db_user.hashed_password):
# # #         raise HTTPException(status_code=401, detail="Invalid username or password")
    
# # #     token = create_access_token(data={"sub": db_user.username, "id": db_user.id})
# # #     return {"access_token": token, "token_type": "bearer", "user_id": db_user.id}

# # # # 3. TASKS: GET USER TASKS
# # # @app.get("/tasks", response_model=List[Task])
# # # def get_tasks(user_id: int, session: Session = Depends(get_session)):
# # #     # Filter tasks by the logged-in user_id
# # #     statement = select(Task).where(Task.user_id == user_id)
# # #     results = session.exec(statement).all()
# # #     return results

# # # # 4. TASKS: CREATE
# # # @app.post("/tasks", response_model=Task)
# # # def create_task(task: Task, session: Session = Depends(get_session)):
# # #     try:
# # #         session.add(task)
# # #         session.commit()
# # #         session.refresh(task)
# # #         return task
# # #     except Exception as e:
# # #         session.rollback()
# # #         raise HTTPException(status_code=500, detail=str(e))

# # # # 5. TASKS: TOGGLE
# # # @app.patch("/tasks/{task_id}")
# # # def toggle_task(task_id: int, session: Session = Depends(get_session)):
# # #     task = session.get(Task, task_id)
# # #     if not task:
# # #         raise HTTPException(status_code=404, detail="Task not found")
# # #     task.is_completed = not task.is_completed
# # #     session.add(task)
# # #     session.commit()
# # #     session.refresh(task)
# # #     return task

# # # # 6. TASKS: DELETE
# # # @app.delete("/tasks/{task_id}")
# # # def delete_task(task_id: int, session: Session = Depends(get_session)):
# # #     task = session.get(Task, task_id)
# # #     if not task:
# # #         raise HTTPException(status_code=404, detail="Task not found")
# # #     session.delete(task)
# # #     session.commit()
# # #     return {"status": "deleted"}

# # # if __name__ == "__main__":
# # #     import uvicorn
# # #     uvicorn.run(app, host="127.0.0.1", port=8000)

# # from fastapi import FastAPI, HTTPException, Depends
# # from fastapi.middleware.cors import CORSMiddleware
# # from sqlmodel import SQLModel, Field, create_engine, Session, select
# # from typing import List, Optional
# # import os
# # from dotenv import load_dotenv

# # # Load Environment Variables
# # load_dotenv()
# # DATABASE_URL = os.getenv("DATABASE_URL")

# # # Connect to Neon
# # engine = create_engine(DATABASE_URL, echo=True)

# # # --- MODELS ---
# # class User(SQLModel, table=True):
# #     id: Optional[int] = Field(default=None, primary_key=True)
# #     username: str = Field(index=True, unique=True)
# #     hashed_password: str

# # class Task(SQLModel, table=True):
# #     id: Optional[int] = Field(default=None, primary_key=True)
# #     content: str
# #     is_completed: bool = Field(default=False)
# #     priority: str = Field(default="Medium")
# #     user_id: int = Field(foreign_key="user.id")

# # # Create Tables
# # def create_db_and_tables():
# #     SQLModel.metadata.create_all(engine)

# # app = FastAPI()

# # # Enable CORS
# # app.add_middleware(
# #     CORSMiddleware,
# #     allow_origins=["*"],
# #     allow_credentials=True,
# #     allow_methods=["*"],
# #     allow_headers=["*"],
# # )

# # @app.on_event("startup")
# # def on_startup():
# #     create_db_and_tables()

# # # --- AUTH ENDPOINTS ---

# # @app.post("/register")
# # def register(user: User):
# #     with Session(engine) as session:
# #         # Check if user exists
# #         statement = select(User).where(User.username == user.username)
# #         existing_user = session.exec(statement).first()
# #         if existing_user:
# #             raise HTTPException(status_code=400, detail="Username already taken")
        
# #         session.add(user)
# #         session.commit()
# #         session.refresh(user)
# #         return {"message": "User created", "user_id": user.id}

# # @app.post("/token")
# # def login(user_data: User):
# #     with Session(engine) as session:
# #         # FIX: Sahi tarah se query karna engine context mein
# #         statement = select(User).where(User.username == user_data.username)
# #         db_user = session.exec(statement).first()
        
# #         if not db_user or db_user.hashed_password != user_data.hashed_password:
# #             raise HTTPException(status_code=401, detail="Invalid username or password")
        
# #         return {"user_id": db_user.id, "username": db_user.username}

# # # --- TASK ENDPOINTS ---

# # @app.get("/tasks", response_model=List[Task])
# # def read_tasks(user_id: int):
# #     with Session(engine) as session:
# #         tasks = session.exec(select(Task).where(Task.user_id == user_id)).all()
# #         return tasks

# # @app.post("/tasks")
# # def create_task(task: Task):
# #     with Session(engine) as session:
# #         session.add(task)
# #         session.commit()
# #         session.refresh(task)
# #         return task

# # @app.delete("/tasks/{task_id}")
# # def delete_task(task_id: int):
# #     with Session(engine) as session:
# #         task = session.get(Task, task_id)
# #         if not task:
# #             raise HTTPException(status_code=404, detail="Task not found")
# #         session.delete(task)
# #         session.commit()
# #         return {"ok": True}

# # @app.get("/")
# # def read_root():
# #     return {"status": "Backend is running!"}

# from fastapi import FastAPI, HTTPException, Depends
# from fastapi.middleware.cors import CORSMiddleware
# from sqlmodel import SQLModel, Field, create_engine, Session, select, text
# from typing import List, Optional
# import os
# from dotenv import load_dotenv

# # Load Environment Variables
# load_dotenv()
# DATABASE_URL = os.getenv("DATABASE_URL")

# # Connect to Neon
# engine = create_engine(DATABASE_URL, echo=True)

# # --- MODELS ---
# class User(SQLModel, table=True):
#     id: Optional[int] = Field(default=None, primary_key=True)
#     username: str = Field(index=True, unique=True)
#     hashed_password: str

# class Task(SQLModel, table=True):
#     id: Optional[int] = Field(default=None, primary_key=True)
#     content: str
#     is_completed: bool = Field(default=False)
#     priority: str = Field(default="Medium")
#     user_id: int = Field(foreign_key="user.id")

# # Create Tables
# def create_db_and_tables():
#     with engine.connect() as connection:
#         # Forcefully dropping tables using raw SQL to bypass any ORM caching
#         # WARNING: This deletes all data.
#         print("Dropping existing tables...")
#         connection.execute(text("DROP TABLE IF EXISTS task CASCADE;"))
#         connection.execute(text("DROP TABLE IF EXISTS \"user\" CASCADE;"))
#         connection.commit()
    
#     print("Creating new tables with updated schema...")
#     SQLModel.metadata.create_all(engine)

# app = FastAPI()

# # Enable CORS
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.on_event("startup")
# def on_startup():
#     # Run the reset logic
#     create_db_and_tables()

# # --- AUTH ENDPOINTS ---

# @app.post("/register")
# def register(user: User):
#     with Session(engine) as session:
#         statement = select(User).where(User.username == user.username)
#         existing_user = session.exec(statement).first()
#         if existing_user:
#             raise HTTPException(status_code=400, detail="Username already taken")
        
#         session.add(user)
#         session.commit()
#         session.refresh(user)
#         return {"message": "User created", "user_id": user.id}

# @app.post("/token")
# def login(user_data: User):
#     with Session(engine) as session:
#         statement = select(User).where(User.username == user_data.username)
#         db_user = session.exec(statement).first()
        
#         if not db_user or db_user.hashed_password != user_data.hashed_password:
#             raise HTTPException(status_code=401, detail="Invalid username or password")
        
#         return {"user_id": db_user.id, "username": db_user.username}

# # --- TASK ENDPOINTS ---

# @app.get("/tasks", response_model=List[Task])
# def read_tasks(user_id: int):
#     with Session(engine) as session:
#         tasks = session.exec(select(Task).where(Task.user_id == user_id)).all()
#         return tasks

# @app.post("/tasks")
# def create_task(task: Task):
#     with Session(engine) as session:
#         try:
#             new_task = Task(
#                 content=task.content,
#                 priority=task.priority,
#                 user_id=task.user_id,
#                 is_completed=False
#             )
#             session.add(new_task)
#             session.commit()
#             session.refresh(new_task)
#             return new_task
#         except Exception as e:
#             session.rollback()
#             print(f"Error creating task: {e}")
#             raise HTTPException(
#                 status_code=500, 
#                 detail=f"Database Error: {str(e)}"
#             )

# @app.delete("/tasks/{task_id}")
# def delete_task(task_id: int):
#     with Session(engine) as session:
#         task = session.get(Task, task_id)
#         if not task:
#             raise HTTPException(status_code=404, detail="Task not found")
#         session.delete(task)
#         session.commit()
#         return {"ok": True}

# @app.get("/")
# def read_root():
#     return {"status": "Backend is running!"}

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Field, create_engine, Session, select, text
from typing import List, Optional
import os
from dotenv import load_dotenv

# Load Environment Variables
load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")

# Engine with pool_pre_ping to fix "SSL connection closed" errors
engine = create_engine(
    DATABASE_URL, 
    echo=True, 
    pool_pre_ping=True,
    connect_args={"sslmode": "require"}
)

# --- MODELS ---
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True)
    hashed_password: str

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    content: str
    is_completed: bool = Field(default=False)
    priority: str = Field(default="Medium")
    user_id: int = Field(foreign_key="user.id")

def create_db_and_tables():
    # Force reset tables one last time to ensure schema is perfect
    with engine.connect() as connection:
        print("Cleaning up database...")
        connection.execute(text("DROP TABLE IF EXISTS task CASCADE;"))
        connection.execute(text("DROP TABLE IF EXISTS \"user\" CASCADE;"))
        connection.commit()
    
    print("Creating tables...")
    SQLModel.metadata.create_all(engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

# --- AUTH ENDPOINTS ---

@app.post("/register")
def register(user: User):
    with Session(engine) as session:
        try:
            statement = select(User).where(User.username == user.username)
            existing_user = session.exec(statement).first()
            if existing_user:
                raise HTTPException(status_code=400, detail="Username already taken")
            
            # Simple User creation
            new_user = User(username=user.username, hashed_password=user.hashed_password)
            session.add(new_user)
            session.commit()
            session.refresh(new_user)
            return {"message": "User created", "user_id": new_user.id}
        except Exception as e:
            session.rollback()
            raise HTTPException(status_code=500, detail=str(e))

@app.post("/token")
def login(user_data: User):
    with Session(engine) as session:
        statement = select(User).where(User.username == user_data.username)
        db_user = session.exec(statement).first()
        
        if not db_user or db_user.hashed_password != user_data.hashed_password:
            raise HTTPException(status_code=401, detail="Invalid username or password")
        
        return {"user_id": db_user.id, "username": db_user.username}

# --- TASK ENDPOINTS ---

@app.get("/tasks", response_model=List[Task])
def read_tasks(user_id: int):
    with Session(engine) as session:
        tasks = session.exec(select(Task).where(Task.user_id == user_id)).all()
        return tasks

@app.post("/tasks")
def create_task(task: Task):
    with Session(engine) as session:
        # Check if user exists to avoid ForeignKey error
        user_exists = session.get(User, task.user_id)
        if not user_exists:
            raise HTTPException(status_code=404, detail=f"User {task.user_id} not found. Register again.")
            
        try:
            new_task = Task(
                content=task.content,
                priority=task.priority,
                user_id=task.user_id,
                is_completed=False
            )
            session.add(new_task)
            session.commit()
            session.refresh(new_task)
            return new_task
        except Exception as e:
            session.rollback()
            raise HTTPException(status_code=500, detail=f"Database Error: {str(e)}")

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    with Session(engine) as session:
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        session.delete(task)
        session.commit()
        return {"ok": True}

@app.get("/")
def read_root():
    return {"status": "Backend is running!"}