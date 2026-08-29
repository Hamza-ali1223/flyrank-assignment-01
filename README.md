# FlyRank AI Backend Internship Repository

Welcome! This repository tracks all assignments and tasks completed during the FlyRank AI Backend Engineering Internship.

---

## 📌 Assignment Directory

Each assignment is housed in its own dedicated branch adhering to the `flyrank/assignment-<N>` naming convention:

| Assignment | Branch | Tech Stack | Status | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Assignment 1** | [`flyrank/assignment-1`](../../tree/flyrank/assignment-1) | Java 25, Micronaut 5.0.4 | Completed | Minimal backend server with GET `/student` & GET `/status` JSON endpoints |
| **Assignment 2** | [`flyrank/assignment-2`](../../tree/flyrank/assignment-2) | Python, FastAPI, SQLite | Completed | Connecting CRUD endpoints to Database (W3 Task) |
| **Assignment 3** | [`flyrank/assignment-3`](../../tree/flyrank/assignment-3) | TypeScript, Node 22, Fastify, PostgreSQL, Docker | Completed | Containerize the stack: Postgres in Docker with migrations, 1000-row seed & `docker compose up` (W3 Task) |

---

## 🚀 How to Access Existing Assignments

To view or run a specific assignment on your local machine:

```bash
# Fetch latest branches from remote
git fetch origin

# Switch to Assignment 1 (Micronaut / Java)
git checkout flyrank/assignment-1

# Switch to Assignment 2 (Python)
git checkout flyrank/assignment-2

# Switch to Assignment 3 (TypeScript / Fastify / Docker)
git checkout flyrank/assignment-3
```

---

## 🆕 How to Start a New Assignment Branch

When starting a new task or assignment:

1. **Switch to `main` and pull the latest changes**:
   ```bash
   git checkout main
   git pull origin main
   ```

2. **Create a clean new branch using the naming convention**:
   ```bash
   # Syntax: git checkout -b flyrank/assignment-<number>
   git checkout -b flyrank/assignment-4
   ```

3. **Develop your task, commit, and push**:
   ```bash
   git add .
   git commit -m "Add implementation for Assignment 3"
   git push -u origin flyrank/assignment-3
   ```

4. **Update `README.md` on `main`**:
   Add your new assignment to the Directory table above in `main`'s `README.md`.
