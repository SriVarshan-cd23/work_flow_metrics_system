const { connectDB, getDB } = require('./server/config/db');

async function checkColumns() {
  await connectDB();
  const db = getDB();
  
  console.log('--- Tasks Columns ---');
  const tasksCols = await db.all('PRAGMA table_info(tasks)');
  tasksCols.forEach(c => console.log(`${c.name} (${c.type})`));
  
  console.log('--- Metrics Columns ---');
  const metricsCols = await db.all('PRAGMA table_info(workflow_metrics)');
  metricsCols.forEach(c => console.log(`${c.name} (${c.type})`));
  
  process.exit(0);
}

checkColumns();
