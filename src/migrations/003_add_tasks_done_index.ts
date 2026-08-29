import type { MigrationBuilder } from 'node-pg-migrate';

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createIndex('tasks', ['done'], { name: 'idx_tasks_done' });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropIndex('tasks', ['done'], { name: 'idx_tasks_done' });
}
