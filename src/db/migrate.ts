import path from 'path';
import runner from 'node-pg-migrate';
import type { Env } from '../config/env';
import { getPool } from './pool';

export async function runMigrations(env: Env): Promise<void> {
  const client = await getPool(env).connect();
  try {
    await runner({
      dbClient: client,
      dir: path.join(__dirname, '..', 'migrations'),
      direction: 'up',
      migrationsTable: 'pgmigrations',
      count: Infinity,
      log: (message) => console.log(`[migrate] ${message}`),
    });
  } finally {
    client.release();
  }
}
