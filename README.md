# FlyRank AI Backend Internship Repository

Welcome! This repository tracks all assignments and tasks completed during the FlyRank AI Backend Engineering Internship.

---

## 📌 Assignment Directory

Each assignment is housed in its own dedicated branch adhering to the `flyrank/assignment-<N>` naming convention:

| Assignment | Branch | Tech Stack | Status | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Assignment 1** | [`flyrank/assignment-1`](../../tree/flyrank/assignment-1) | Java 25, Micronaut 5.0.4 | Completed | Minimal backend server with GET `/student` & GET `/status` JSON endpoints |
| **Assignment 2** | [`flyrank/assignment-2`](../../tree/flyrank/assignment-2) | Python, FastAPI, SQLite | Completed | Connecting CRUD endpoints to Database (W3 Task) |

---

## 🚀 Assignment 2: SQLite Database Integration

This branch contains the completion of Assignment A2, where we migrated an in-memory CRUD task API to a persistent SQLite database.

### 1. Why SQLite?
SQLite was chosen for this project because it is incredibly lightweight and serverless. Unlike larger databases like PostgreSQL that require complex background servers and networking, SQLite stores everything in a single, local file. This gives us the perfect combination of zero-setup simplicity while still proving that our data securely survives a server restart.

### 2. Database Location
The database is fully self-contained and automatically generated when the application runs. It is stored locally in the root directory of the project in a file named `tasks.db`.

### 3. How to Start the Project
To launch the FastAPI server, simply run the following command in your terminal:
```bash
uvicorn src.main:app --reload
```
Once running, you can access the interactive API documentation (Swagger UI) by navigating to `http://127.0.0.1:8000/docs` in your browser.

### 4. Database Screenshot
Here is a look at the database state as viewed through DB Browser for SQLite:

![DB Browser Screenshot](./screenshots/db-browser.png)

### 5. Example SQL Query
As part of the assignment, I explored the database directly. Here is an example of a SQL query I executed manually in DB Browser:

```sql
SELECT * FROM tasks WHERE done = 1;
```
*What it does:* This query asks the database to look through the `tasks` table and return only the specific rows where the task has been marked as completed (`done = 1`).
