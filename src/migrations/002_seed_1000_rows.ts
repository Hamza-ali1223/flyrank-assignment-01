import type { MigrationBuilder } from 'node-pg-migrate';

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.sql(`
    INSERT INTO tasks (title, done)
    SELECT 'Task ' || g, g % 10 = 0
    FROM generate_series(1, 1000) AS g;
  `);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.sql("DELETE FROM tasks WHERE title LIKE 'Task %'");
}
