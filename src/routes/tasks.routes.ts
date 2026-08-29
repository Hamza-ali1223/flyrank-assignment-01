import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { TaskService } from '../services/tasks.service';

const idParamSchema = z.coerce.number().int().positive();
const createTaskSchema = z.object({ title: z.string().min(1) });
const updateTaskSchema = z.object({ title: z.string().min(1), done: z.boolean() });

interface TaskRoutesOptions {
  taskService: TaskService;
}

export async function taskRoutes(app: FastifyInstance, options: TaskRoutesOptions): Promise<void> {
  const { taskService } = options;

  const parseId = (request: { params: unknown }): number =>
    idParamSchema.parse((request.params as Record<string, unknown>).id);

  app.get('/tasks', async () => taskService.listTasks());

  app.get('/tasks/:id', async (request) => {
    return taskService.getTask(parseId(request));
  });

  app.post('/tasks', async (request, reply) => {
    const body = createTaskSchema.parse(request.body);
    const task = await taskService.createTask({ title: body.title });
    return reply.status(201).send(task);
  });

  app.put('/tasks/:id', async (request) => {
    const id = parseId(request);
    const body = updateTaskSchema.parse(request.body);
    return taskService.updateTask(id, { title: body.title, done: body.done });
  });

  app.delete('/tasks/:id', async (request, reply) => {
    await taskService.deleteTask(parseId(request));
    return reply.status(204).send();
  });
}
