import { NotFoundError } from '../errors';
import type { CreateTaskInput, Task, TaskRepository, UpdateTaskInput } from '../repositories/types';

export class TaskService {
  constructor(private readonly repository: TaskRepository) {}

  listTasks(): Promise<Task[]> {
    return this.repository.getAll();
  }

  async getTask(id: number): Promise<Task> {
    const task = await this.repository.getById(id);
    if (!task) {
      throw new NotFoundError(`Task with id ${id} not found`);
    }
    return task;
  }

  createTask(input: CreateTaskInput): Promise<Task> {
    return this.repository.create(input);
  }

  async updateTask(id: number, input: UpdateTaskInput): Promise<Task> {
    const task = await this.repository.update(id, input);
    if (!task) {
      throw new NotFoundError(`Task with id ${id} not found`);
    }
    return task;
  }

  async deleteTask(id: number): Promise<void> {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new NotFoundError(`Task with id ${id} not found`);
    }
  }
}
