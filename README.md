# FlyRank AI Backend Internship

## Assignment 3: Containerize Your Stack (TypeScript Edition)

Branch `flyrank/assignment-3` — the third stack in the series (A1 Java/Micronaut, A2 Python/FastAPI + SQLite, A3 **TypeScript/Fastify + Postgres**). The same Tasks CRUD contract as A2, now running on a real database server that lives in Docker, starts with one command, and — the moment that stops being a demo — **keeps its data across app and container restarts**.

---

### 1. Stack & why (researched choices)

| Piece | Choice | Why |
| :--- | :--- | :--- |
| Language | TypeScript (Node 22) | Third language of the series; strict types from route to SQL call |
| Framework | **Fastify** | TS-first, fast, schema validation + logging built in; Express is legacy, Hono is edge-first, NestJS enforces structure but is too heavy for a slim image |
| DB driver | `pg` (node-postgres) | Pure JS (no native build → tiny alpine image), raw SQL with `$1` parameterized queries — no ORM hiding the SQL |
| Migrations | **node-pg-migrate** | The TS-ecosystem equivalent of Flyway: numbered migration files, applied in order, tracked in a `pgmigrations` history table, with `down` for rollback |
| Database | Postgres 17 (alpine) in Docker | Named volume `pgdata` for persistence |
| Image | Multi-stage `node:22-alpine` | Build → prod-deps → runtime; non-root user; expect well under 150 MB (check with `docker image ls`) |

### 2. Architecture (separation of concerns)

```
src/
  server.ts                      # entrypoint: load env → run migrations → listen
  app.ts                         # Fastify wiring: error handler, repository injection
  config/env.ts                  # zod-validated environment (fails fast on bad config)
  routes/tasks.routes.ts         # HTTP layer only: parse, validate, respond
  services/tasks.service.ts      # business rules (404 logic) — no SQL, no HTTP
  repositories/types.ts          # TaskRepository interface (the contract)
  repositories/postgres.repository.ts  # pg implementation (parameterized SQL)
  db/pool.ts                     # single pg connection pool
  db/migrate.ts                  # runs node-pg-migrate programmatically at boot
  migrations/                    # 001 create table · 002 seed 1000 rows · 003 index
```

Request flow: **routes → service → repository interface → Postgres**. Only the repository layer knows `pg` exists; the service and routes never import SQL. The interface is the swap point: a different storage (in-memory, another DB) only needs a new class implementing `TaskRepository` and one wiring line changed in `app.ts` — routes and service stay untouched.

### 3. Configuration

Copy `.env.example` to `.env` (already gitignored — `.env.example` is the committed template):

- `DATABASE_URL` — used when running the app **directly on your machine** (`npm run dev`).
- `PORT` — server port (default `8000`).
- `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` — configure the **containerized** Postgres; inside compose the app's `DATABASE_URL` is rebuilt from these to point at the `db` service (the `.env` value is overridden in `docker-compose.yml`).

### 4. Run it (one command)

```bash
docker compose up --build
```

Then open `http://localhost:8000/health`. The app container runs migrations before listening, and `depends_on: service_healthy` means it waits for Postgres's `pg_isready` healthcheck — no "connection refused at boot".

Local development without Docker for the app (DB still needs to exist somewhere):

```bash
npm install
npm run dev        # uses DATABASE_URL from .env
```

### 5. API examples

```bash
curl http://localhost:8000/tasks              # list (1000 seeded rows)
curl http://localhost:8000/tasks/1            # single → 404 if unknown
curl -X POST http://localhost:8000/tasks \
     -H "Content-Type: application/json" \
     -d '{"title":"Write A3 README"}'         # → 201 Created
curl -X PUT http://localhost:8000/tasks/1001 \
     -H "Content-Type: application/json" \
     -d '{"title":"Write A3 README","done":true}'
curl -X DELETE http://localhost:8000/tasks/1001   # → 204 No Content
```

Errors are normalized: unknown id → `404`, invalid body/params → `400` (A2's single-get returned `500` for missing rows; that's fixed here).

### 6. Migrations

| File | What it does |
| :--- | :--- |
| `001_create_tasks.ts` | `CREATE TABLE tasks (id serial PK, title text NOT NULL, done boolean NOT NULL DEFAULT false)` |
| `002_seed_1000_rows.ts` | One `INSERT ... SELECT ... FROM generate_series(1, 1000)` — exactly **1000 rows total**, every 10th done |
| `003_add_tasks_done_index.ts` | `idx_tasks_done` on `done` (used by the EXPLAIN stretch below) |

They run automatically in order at boot; applied ones are recorded in the `pgmigrations` table and never run twice.

### 7. Persistence proof (how this was checked)

1. `docker compose up --build` → `curl localhost:8000/tasks` → 1000 rows.
2. `curl -X POST .../tasks` a new task → note its id (e.g. `1001`).
3. `docker compose down` — container destroyed. **Volume `pgdata` survives.** (Never `down -v` for this demo: that deletes the volume.)
4. `docker compose up` → `curl localhost:8000/tasks/1001` → **still there.**

*(Screenshots of this proof go in `screenshots/`.)*

### 8. Stretch: EXPLAIN ANALYZE before/after an index

The index already exists (migration 003), so drop it to see the "before":

```sql
DROP INDEX idx_tasks_done;
EXPLAIN ANALYZE SELECT * FROM tasks WHERE done;          -- Seq Scan on tasks
CREATE INDEX idx_tasks_done ON tasks(done);
ANALYZE tasks;                                            -- refresh planner statistics
EXPLAIN ANALYZE SELECT * FROM tasks WHERE done;           -- Bitmap/Index Scan via idx_tasks_done
```

Honest note: with only 1000 rows Postgres's planner sometimes still prefers a Seq Scan — the whole table fits in a handful of pages, so scanning can be cheaper than index lookups. That's the planner being smart, not the index being useless; indexes pay off as the table grows.

### 9. Honest architecture notes

- This is a **TypeScript rewrite** of the A2 contract, not a continuation of the Python code — A2 stays untouched on `flyrank/assignment-2`.
- The assignment's "swap storage, change one file" story is demonstrated at the interface level in this branch: `TaskRepository` is the contract, `PostgresTaskRepository` its only implementation, and routes/services are storage-agnostic (no `pg` imports outside the repository and pool layers).
- A2 seeded 3 tasks from Python code; here seeding is a versioned SQL migration using `generate_series` — the database defines its own initial state.
