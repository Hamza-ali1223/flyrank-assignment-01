from fastapi import FastAPI, HTTPException
import sqlite3
from pydantic import BaseModel


class TaskCreate(BaseModel):
    title:str
app = FastAPI()

DB_NAME = "tasks.db"

def init_db():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    #2 Create the tasks table if it does not exists
    cursor.execute("""
                   CREATE TABLE IF NOT EXISTS tasks (
                       id INTEGER PRIMARY KEY AUTOINCREMENT,
                       title TEXT NOT NULL,
                       done INTEGER NOT NULL DEFAULT 0
                   )
                   """)
    
    cursor.execute("SELECT COUNT(*) FROM tasks")
    count = cursor.fetchone()[0]
    
    if count == 0:
        cursor.execute("INSERT INTO TASKS (title,done) VALUES ('BUY MILK',0)")
        cursor.execute("INSERT INTO TASKS (title,done) VALUES ('Learn Fastapi ',0)")
        cursor.execute("INSERT INTO TASKS (title,done) VALUES ('Master SQLITE',1)")
        conn.commit()
        
    
init_db()
    
@app.get("/")
def read_root():
      return {"message":"Welcome to Stage 0!"}
  
  
@app.get("/tasks")
def get_all_tasks():
        conn = sqlite3.connect(DB_NAME)
        cursor = conn.cursor()
        
        cursor.execute("SELECT id, title, done FROM tasks")
        rows = cursor.fetchall()
        conn.close()
        
        tasks  = []
        for row in rows:
            tasks.append(
                {
                    "id":row[0],
                    "title":row[1],
                    "done":row[2]
                })
        return tasks
            
@app.get("/tasks/{task_id}")
def get_single_task(task_id:int):
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    cursor.execute("SELECT id, title, done from tasks where id=?",(task_id,))
    row = cursor.fetchone()
    
    conn.close()
    if(row==None):
        raise HTTPException(status_code=500)
    
    return  {
                    "id":row[0],
                    "title":row[1],
                    "done":row[2]
                }

@app.post("/tasks", status_code=201)
def create_task(task:TaskCreate):
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    cursor.execute("INSERT INTO tasks (title,done) VALUES (?,?)",(task.title,0))
    conn.commit()
    
    new_id = cursor.lastrowid
    
    conn.close()
    
    return {"id": new_id, "title":task.title, "done":0}


# 1. The Pydantic Model
class TaskUpdate(BaseModel):
    title: str
    done: int

# 2. The Endpoint
@app.put("/tasks/{task_id}")
def update_task(task_id: int, task: TaskUpdate):
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Execute the UPDATE query. 
    # The placeholders (?) map to: task.title, task.done, and task_id
    cursor.execute("UPDATE tasks SET title = ?, done = ? WHERE id = ?", (task.title, task.done, task_id))
    
    # Save the changes!
    conn.commit()
    
    # Optional but good: check if a row was actually updated
    if cursor.rowcount == 0:
         conn.close()
         raise HTTPException(status_code=404, detail="Task not found")
         
    conn.close()
    
    # Return the updated data so the user sees the new state
    return {"id": task_id, "title": task.title, "done": task.done}


@app.delete("/tasks/{task_id}", status_code=204)
def delete_task(task_id: int):
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Execute the DELETE query
    cursor.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    
    # Save the changes!
    conn.commit()
    
    if cursor.rowcount == 0:
         conn.close()
         raise HTTPException(status_code=404, detail="Task not found")
         
    conn.close()
    # Status code 204 means "No Content", so we don't need to return anything!
    return