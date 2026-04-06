const Task = require('../models/Task');
const Metric = require('../models/Metric');
const Log = require('../models/Log');

// GET /api/tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.getAll();
    return res.json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    console.error('getAllTasks error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch tasks' });
  }
};

// GET /api/tasks/:id
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    return res.json({ success: true, data: task });
  } catch (err) {
    console.error('getTaskById error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch task' });
  }
};

// POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description, assigned_to, priority } = req.body;

    const taskId = await Task.create({
      title,
      description,
      assigned_to: assigned_to || null,
      priority: priority || 'medium',
      status: 'pending',
      created_by: req.user.id
    });

    // Initialize metrics for this task
    await Metric.upsert({ task_id: taskId, completion_rate: 0, efficiency_score: 100, delay_time: 0 });

    await Log.create(req.user.id, 'task_created', `Task ID: ${taskId}, Title: "${title}"`);

    const task = await Task.findById(taskId);
    return res.status(201).json({ success: true, message: 'Task created', data: task });
  } catch (err) {
    console.error('createTask error:', err);
    return res.status(500).json({ success: false, error: 'Failed to create task' });
  }
};

// PUT /api/tasks/:id  — full update (requires title)
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, assigned_to, priority, status } = req.body;

    const existing = await Task.findById(id);
    if (!existing) return res.status(404).json({ success: false, error: 'Task not found' });

    await Task.update(id, { title, description, assigned_to, priority, status });

    // Sync metrics when task is completed or in_progress
    const newStatus = status || existing.status;
    if (newStatus === 'completed') {
      await Metric.upsert({ task_id: id, completion_rate: 100, efficiency_score: 100, delay_time: 0 });
    } else if (newStatus === 'in_progress') {
      await Metric.upsert({ task_id: id, completion_rate: 50, efficiency_score: 100, delay_time: 0 });
    } else if (newStatus === 'pending') {
      await Metric.upsert({ task_id: id, completion_rate: 0, efficiency_score: 100, delay_time: 0 });
    } else if (newStatus === 'delayed') {
      await Metric.upsert({ task_id: id, completion_rate: existing.completion_rate || 0, efficiency_score: 60, delay_time: 1 });
    }

    await Log.create(req.user.id, 'task_updated', `Task ID: ${id}`);

    const updated = await Task.findById(id);
    return res.json({ success: true, message: 'Task updated', data: updated });
  } catch (err) {
    console.error('updateTask error:', err);
    return res.status(500).json({ success: false, error: 'Failed to update task' });
  }
};

// PATCH /api/tasks/:id/status  — status-only update
exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const existing = await Task.findById(id);
    if (!existing) return res.status(404).json({ success: false, error: 'Task not found' });

    await Task.updateStatus(id, status);

    // Sync metrics
    if (status === 'completed') {
      await Metric.upsert({ task_id: id, completion_rate: 100, efficiency_score: 100, delay_time: 0 });
    } else if (status === 'in_progress') {
      await Metric.upsert({ task_id: id, completion_rate: 50, efficiency_score: 100, delay_time: 0 });
    } else if (status === 'pending') {
      await Metric.upsert({ task_id: id, completion_rate: 0, efficiency_score: 100, delay_time: 0 });
    } else if (status === 'delayed') {
      await Metric.upsert({ task_id: id, completion_rate: existing.completion_rate || 0, efficiency_score: 60, delay_time: 1 });
    }

    await Log.create(req.user.id, 'task_status_changed', `Task ID: ${id} → ${status}`);

    const updated = await Task.findById(id);
    return res.json({ success: true, message: `Status updated to "${status}"`, data: updated });
  } catch (err) {
    console.error('updateTaskStatus error:', err);
    return res.status(500).json({ success: false, error: 'Failed to update task status' });
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Task.delete(id);
    if (!deleted) return res.status(404).json({ success: false, error: 'Task not found' });

    await Log.create(req.user.id, 'task_deleted', `Task ID: ${id}`);
    return res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    console.error('deleteTask error:', err);
    return res.status(500).json({ success: false, error: 'Failed to delete task' });
  }
};
