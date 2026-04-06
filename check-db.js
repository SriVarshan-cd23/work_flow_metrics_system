const { connectDB, getDB } = require('./server/config/db');

async function checkDB() {
  await connectDB();
  const db = getDB();
  
  const users = await db.all('SELECT * FROM users');
  console.log('Users Count:', users.length);
  users.forEach(u => console.log(`User: ${u.id}, ${u.name}, ${u.email}, ${u.role}`));
  
  const tasks = await db.all('SELECT * FROM tasks');
  console.log('Tasks Count:', tasks.length);
  tasks.forEach(t => console.log(`Task: ${t.id}, ${t.title}, ${t.status}, assigned_to: ${t.assigned_to}`));
  
  process.exit(0);
}

checkDB().catch(err => {
  console.error(err);
  process.exit(1);
});
