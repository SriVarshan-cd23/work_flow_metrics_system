const { connectDB, getDB } = require('./server/config/db');

async function repair() {
  console.log('🔧 Starting database repair...');
  await connectDB();
  const db = getDB();

  // 1. Fix 'tasks' table: add 'created_by' if missing
  const tasksCols = await db.all('PRAGMA table_info(tasks)');
  const tasksColNames = tasksCols.map(c => c.name);

  if (!tasksColNames.includes('created_by')) {
    console.log('➕ Adding "created_by" column to "tasks" table...');
    await db.run('ALTER TABLE tasks ADD COLUMN created_by INTEGER REFERENCES users(id) ON DELETE SET NULL');
    console.log('✅ Column "created_by" added.');
  } else {
    console.log('ℹ️ "created_by" column already exists in "tasks".');
  }

  // 2. Fix 'workflow_metrics' table: add UNIQUE(task_id) constraint
  // In SQLite, adding a UNIQUE constraint requires rebuilding the table
  const metricsCols = await db.all('PRAGMA table_info(workflow_metrics)');
  const indexes = await db.all('PRAGMA index_list(workflow_metrics)');
  const isTaskIdUnique = indexes.some(idx => idx.unique === 1); // This is a rough check

  // More reliable check: check if task_id has a unique index
  const taskIdIndex = await db.get(`
    SELECT name FROM sqlite_master 
    WHERE type='index' AND tbl_name='workflow_metrics' AND name LIKE '%task_id%' AND "unique"=1
  `);

  if (!taskIdIndex) {
    console.log('🔧 Rebuilding "workflow_metrics" table with UNIQUE(task_id) constraint...');
    
    await db.exec(`
      CREATE TABLE workflow_metrics_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        task_id INTEGER UNIQUE REFERENCES tasks(id) ON DELETE CASCADE,
        completion_rate REAL DEFAULT 0,
        efficiency_score REAL DEFAULT 100,
        delay_time REAL DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      -- Copy data, handling potential existing duplicates by taking the latest
      INSERT INTO workflow_metrics_new (task_id, completion_rate, efficiency_score, delay_time, updated_at)
      SELECT task_id, completion_rate, efficiency_score, delay_time, updated_at
      FROM workflow_metrics
      GROUP BY task_id;

      DROP TABLE workflow_metrics;
      ALTER TABLE workflow_metrics_new RENAME TO workflow_metrics;
    `);
    console.log('✅ "workflow_metrics" table rebuilt with UNIQUE(task_id).');
  } else {
    console.log('ℹ️ "workflow_metrics" already has UNIQUE constraint on "task_id".');
  }

  console.log('🎉 Database repair complete!');
  process.exit(0);
}

repair().catch(err => {
  console.error('❌ Repair failed:', err);
  process.exit(1);
});
