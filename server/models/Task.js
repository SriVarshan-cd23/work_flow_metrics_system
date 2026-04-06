const { getDB } = require('../config/db');

class Task {
  static async getAll() {
    const db = getDB();
    return db.all(`
      SELECT 
        t.*,
        u.name AS assigned_user,
        c.name AS created_by_name,
        wm.completion_rate,
        wm.efficiency_score,
        wm.delay_time
      FROM tasks t
      LEFT JOIN users u ON t.assigned_to = u.id
      LEFT JOIN users c ON t.created_by = c.id
      LEFT JOIN workflow_metrics wm ON t.id = wm.task_id
      ORDER BY t.created_at DESC
    `);
  }

  static async findById(id) {
    const db = getDB();
    return db.get(`
      SELECT 
        t.*,
        u.name AS assigned_user,
        c.name AS created_by_name,
        wm.completion_rate,
        wm.efficiency_score,
        wm.delay_time
      FROM tasks t
      LEFT JOIN users u ON t.assigned_to = u.id
      LEFT JOIN users c ON t.created_by = c.id
      LEFT JOIN workflow_metrics wm ON t.id = wm.task_id
      WHERE t.id = ?
    `, [id]);
  }

  static async create({ title, description, assigned_to, priority, status, created_by }) {
    const db = getDB();
    const result = await db.run(
      `INSERT INTO tasks (title, description, assigned_to, priority, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        title,
        description || null,
        assigned_to || null,
        priority || 'medium',
        status || 'pending',
        created_by || null
      ]
    );
    return result.lastID;
  }

  static async update(id, { title, description, assigned_to, status, priority }) {
    const db = getDB();
    const result = await db.run(
      `UPDATE tasks SET
        title       = COALESCE(?, title),
        description = COALESCE(?, description),
        assigned_to = COALESCE(?, assigned_to),
        status      = COALESCE(?, status),
        priority    = COALESCE(?, priority),
        updated_at  = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [title ?? null, description ?? null, assigned_to ?? null, status ?? null, priority ?? null, id]
    );
    return result.changes > 0;
  }

  // Update only the status column
  static async updateStatus(id, status) {
    const db = getDB();
    const result = await db.run(
      `UPDATE tasks SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [status, id]
    );
    return result.changes > 0;
  }

  static async delete(id) {
    const db = getDB();
    const result = await db.run('DELETE FROM tasks WHERE id = ?', [id]);
    return result.changes > 0;
  }
}

module.exports = Task;
