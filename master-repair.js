const { connectDB, getDB } = require('./server/config/db');

async function repair() {
  console.log('🔧 Starting master database repair...');
  await connectDB();
  const db = getDB();

  // Disable FKs temporarily
  await db.run('PRAGMA foreign_keys = OFF');
  console.log('⏸️ Foreign keys disabled.');

  try {
    // 1. Fix 'tasks' table
    const tasksCols = await db.all('PRAGMA table_info(tasks)');
    const tasksColNames = tasksCols.map(c => c.name);

    if (!tasksColNames.includes('created_by')) {
      console.log('➕ Adding "created_by" column to "tasks"...');
      await db.run('ALTER TABLE tasks ADD COLUMN created_by INTEGER REFERENCES users(id) ON DELETE SET NULL');
    }

    // 2. Fix 'workflow_metrics' table (force rebuild to ensure UNIQUE constraint)
    console.log('🔧 Rebuilding "workflow_metrics" table...');
    await db.exec(`
      CREATE TABLE IF NOT EXISTS workflow_metrics_temp (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        task_id INTEGER UNIQUE REFERENCES tasks(id) ON DELETE CASCADE,
        completion_rate REAL DEFAULT 0,
        efficiency_score REAL DEFAULT 100,
        delay_time REAL DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      -- Clear existing potential duplicates or just copy if possible
      INSERT OR IGNORE INTO workflow_metrics_temp (task_id, completion_rate, efficiency_score, delay_time, updated_at)
      SELECT task_id, completion_rate, efficiency_score, delay_time, updated_at
      FROM workflow_metrics;

      DROP TABLE IF EXISTS workflow_metrics;
      ALTER TABLE workflow_metrics_temp RENAME TO workflow_metrics;
    `);
    console.log('✅ "workflow_metrics" table repaired.');

  } catch (err) {
    console.error('❌ Error during repair:', err);
  } finally {
    await db.run('PRAGMA foreign_keys = ON');
    console.log('▶️ Foreign keys re-enabled.');
  }

  console.log('🎉 Master repair complete!');
  process.exit(0);
}

repair();
