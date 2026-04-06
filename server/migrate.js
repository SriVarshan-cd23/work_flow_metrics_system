/**
 * Migration: rebuild workflow_metrics with UNIQUE constraint on task_id
 * Run once: node migrate.js
 */
require('dotenv').config();
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

async function migrate() {
  const db = await open({
    filename: path.join(__dirname, 'database.sqlite'),
    driver: sqlite3.Database
  });

  console.log('🔧 Running migration...');

  await db.exec(`
    -- Rebuild workflow_metrics with UNIQUE constraint
    CREATE TABLE IF NOT EXISTS workflow_metrics_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER UNIQUE REFERENCES tasks(id) ON DELETE CASCADE,
      completion_rate REAL DEFAULT 0,
      efficiency_score REAL DEFAULT 100,
      delay_time REAL DEFAULT 0,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Copy existing data (deduplicate by keeping the latest row per task_id)
    INSERT OR IGNORE INTO workflow_metrics_new (task_id, completion_rate, efficiency_score, delay_time, updated_at)
    SELECT task_id, completion_rate, efficiency_score, delay_time, updated_at
    FROM workflow_metrics
    WHERE task_id IN (
      SELECT task_id FROM workflow_metrics GROUP BY task_id HAVING MAX(id)
    );

    DROP TABLE workflow_metrics;
    ALTER TABLE workflow_metrics_new RENAME TO workflow_metrics;
  `);

  // Remove non-existent start_time / end_time columns from tasks if they exist
  const cols = await db.all("PRAGMA table_info(tasks)");
  const colNames = cols.map(c => c.name);
  if (colNames.includes('start_time') || colNames.includes('end_time')) {
    console.log('  Removing start_time/end_time from tasks...');
    await db.exec(`
      CREATE TABLE tasks_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT DEFAULT 'pending',
        priority TEXT DEFAULT 'medium',
        assigned_to INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
      INSERT INTO tasks_new (id, title, description, status, priority, assigned_to, created_at, updated_at)
      SELECT id, title, description, status, priority, assigned_to, created_at, updated_at FROM tasks;
      DROP TABLE tasks;
      ALTER TABLE tasks_new RENAME TO tasks;
    `);
  }

  await db.close();
  console.log('✅ Migration complete!');
}

migrate().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
