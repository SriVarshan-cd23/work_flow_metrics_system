const { connectDB, getDB } = require('./server/config/db');

async function checkIndexes() {
  await connectDB();
  const db = getDB();
  
  const indexes = await db.all('PRAGMA index_list(workflow_metrics)');
  console.log('--- Indexes on workflow_metrics ---');
  console.table(indexes);
  
  for (const idx of indexes) {
    const info = await db.all(`PRAGMA index_info(${idx.name})`);
    console.log(`Index ${idx.name} info:`);
    console.table(info);
  }
  
  process.exit(0);
}

checkIndexes();
