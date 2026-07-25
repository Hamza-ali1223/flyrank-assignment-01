from fastapi import FastAPI
import sqlite3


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
  
  
@app.get("/tasks"):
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