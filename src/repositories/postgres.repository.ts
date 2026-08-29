import type { Pool } from 'pg';
import type { CreateTaskInput, Task, TaskRepository, UpdateTaskInput } from './types';

interface TaskRow {
  id: number;
  title: string;
  done: boolean;
}

export class PostgresTaskRepository implements TaskRepository {
  constructor(private readonly pool: Pool) {}

  private toTask(row: TaskRow): Task {
    return { id: row.id, title: row.title, done: row.done };
  }

  async getAll(): Promise<Task[]> {
    const result = await this.pool.query<TaskRow>('SELECT id, title, done FROM tasks ORDER BY id');
    return result.rows.map((row) => this.toTask(row));
  }

  async getById(id: number): Promise<Task | null> {
    const result = await this.pool.query<TaskRow>(
      'SELECT id, title, done FROM tasks WHERE id = $1',
      [id],
    );
    return result.rows[0] ? this.toTask(result.rows[0]) : null;
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const result = await this.pool.query<TaskRow>(
      'INSERT INTO tasks (title, done) VALUES ($1, false) RETURNING id, title, done',
      [input.title],
    );
    return this.toTask(result.rows[0]);
  }

  async update(id: number, input: UpdateTaskInput): Promise<Task | null> {
    const result = await this.pool.query<TaskRow>(
      'UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING id, title, done',
      [input.title, input.done, id],
    );
    return result.rows[0] ? this.toTask(result.rows[0]) : null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
