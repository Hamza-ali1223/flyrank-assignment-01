import { buildApp } from './app';
import { loadEnv } from './config/env';
import { runMigrations } from './db/migrate';

async function main(): Promise<void> {
  const env = loadEnv();

  console.log('Applying pending migrations...');
  await runMigrations(env);

  const app = buildApp(env);

  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => {
      app.close().finally(() => process.exit(0));
    });
  }

  await app.listen({ port: env.PORT, host: '0.0.0.0' });
  console.log(`Server listening on port ${env.PORT}`);
}

main().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
