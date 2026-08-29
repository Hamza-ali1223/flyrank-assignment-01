export interface Task {
  id: number;
  title: string;
  done: boolean;
}

export interface CreateTaskInput {
  title: string;
}

export interface UpdateTaskInput {
  title: string;
  done: boolean;
}

export interface TaskRepository {
  getAll(): Promise<Task[]>;
  getById(id: number): Promise<Task | null>;
  create(input: CreateTaskInput): Promise<Task>;
  update(id: number, input: UpdateTaskInput): Promise<Task | null>;
  delete(id: number): Promise<boolean>;
}
