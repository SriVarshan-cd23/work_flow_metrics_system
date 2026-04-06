const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

async function setupDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  });

  console.log('Connected to MySQL server.');

  const sqlPath = path.join(__dirname, 'database_setup.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');

  console.log('Executing database setup script...');
  try {
    await connection.query(sql);
    console.log('✅ Database and tables created successfully.');
  } catch (err) {
    console.error('❌ Error setting up database:', err.message);
  } finally {
    await connection.end();
  }
}

setupDatabase();
