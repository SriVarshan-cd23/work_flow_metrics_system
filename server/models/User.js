const { getDB } = require('../config/db');

class User {
  static async findByEmail(email) {
    const db = getDB();
    return db.get('SELECT * FROM users WHERE email = ?', [email]);
  }

  static async findById(id) {
    const db = getDB();
    return db.get('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [id]);
  }

  static async create({ name, email, password, role }) {
    const db = getDB();
    const result = await db.run(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role || 'user']
    );
    return result.lastID;
  }

  static async getAll() {
    const db = getDB();
    return db.all('SELECT id, name, email, role, created_at FROM users ORDER BY name ASC');
  }
}

module.exports = User;
