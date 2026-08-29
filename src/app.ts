import Fastify, { type FastifyInstance } from 'fastify';
import { ZodError } from 'zod';
import { NotFoundError } from './errors';
import { closePool, getPool } from './db/pool';
import { PostgresTaskRepository } from './repositories/postgres.repository';
import type { TaskRepository } from './repositories/types';
import { TaskService } from './services/tasks.service';
import { taskRoutes } from './routes/tasks.routes';
import type { Env } from './config/env';

export function buildApp(env: Env): FastifyInstance {
  const app = Fastify({ logger: true });

  const repository: TaskRepository = new PostgresTaskRepository(getPool(env));
  const taskService = new TaskService(repository);

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof NotFoundError) {
      return reply.status(404).send({ error: error.message });
    }
    if (error instanceof ZodError) {
      return reply.status(400).send({ error: 'Validation failed', details: error.flatten().fieldErrors });
    }
    app.log.error(error, 'Unhandled error');
    return reply.status(500).send({ error: 'Internal server error' });
  });

  app.get('/health', async () => ({ status: 'ok' }));

  app.addHook('onClose', async () => {
    await closePool();
  });

  app.register(taskRoutes, { taskService });

  return app;
}
