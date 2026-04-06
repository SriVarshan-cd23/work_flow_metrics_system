const { getDB } = require('../config/db');

class Metric {
  static async getAll() {
    const db = getDB();
    return db.all(`
      SELECT wm.*, t.title AS task_title, t.status AS task_status
      FROM workflow_metrics wm
      JOIN tasks t ON wm.task_id = t.id
      ORDER BY wm.updated_at DESC
    `);
  }

  static async getSummary() {
    const db = getDB();
    const summary = await db.get(`
      SELECT
        COUNT(*)                           AS total_tasks,
        SUM(CASE WHEN status = 'completed'  THEN 1 ELSE 0 END) AS completed_tasks,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) AS in_progress_tasks,
        SUM(CASE WHEN status = 'pending'    THEN 1 ELSE 0 END) AS pending_tasks,
        SUM(CASE WHEN status = 'delayed'    THEN 1 ELSE 0 END) AS delayed_tasks
      FROM tasks
    `);

    const metrics = await db.get(`
      SELECT
        ROUND(AVG(completion_rate), 1)  AS avg_completion,
        ROUND(AVG(efficiency_score), 1) AS avg_efficiency,
        ROUND(SUM(delay_time), 1)       AS total_delay
      FROM workflow_metrics
    `);

    return { ...summary, ...metrics };
  }

  // Insert or update metric for a task
  static async upsert({ task_id, completion_rate, efficiency_score, delay_time }) {
    const db = getDB();
    await db.run(`
      INSERT INTO workflow_metrics (task_id, completion_rate, efficiency_score, delay_time)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(task_id) DO UPDATE SET
        completion_rate = excluded.completion_rate,
        efficiency_score = excluded.efficiency_score,
        delay_time = excluded.delay_time,
        updated_at = CURRENT_TIMESTAMP
    `, [task_id, completion_rate ?? 0, efficiency_score ?? 100, delay_time ?? 0]);
  }
}

module.exports = Metric;
