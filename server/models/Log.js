const { getDB } = require('../config/db');

class Log {
  static async create(user_id, action, details = null) {
    try {
      const db = getDB();
      await db.run(
        'INSERT INTO activity_logs (user_id, action, details) VALUES (?, ?, ?)',
        [user_id, action, details]
      );
    } catch (err) {
      // Logging should never crash the app
      console.error('Log error:', err.message);
    }
  }

  static async getAll() {
    const db = getDB();
    return db.all(`
      SELECT al.id, al.action, al.details, al.timestamp, u.name AS user_name
      FROM activity_logs al
      LEFT JOIN users u ON al.user_id = u.id
      ORDER BY al.timestamp DESC
      LIMIT 200
    `);
  }
}

module.exports = Log;
