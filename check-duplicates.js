const { connectDB, getDB } = require('./server/config/db');

async function checkDuplicates() {
  await connectDB();
  const db = getDB();
  
  const dups = await db.all('SELECT task_id, COUNT(*) as count FROM workflow_metrics GROUP BY task_id HAVING count > 1');
  console.log('--- Duplicate task_ids in workflow_metrics ---');
  console.table(dups);
  
  const all = await db.all('SELECT * FROM workflow_metrics');
  console.log('--- All lines in workflow_metrics ---');
  console.table(all);
  
  process.exit(0);
}

checkDuplicates();
