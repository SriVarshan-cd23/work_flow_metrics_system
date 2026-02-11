const db = require('../config/db');

// @desc    Get all tasks
exports.getAllTasks = async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT t.*, u.name as assigned_user, wm.efficiency_score, wm.delay_time
      FROM tasks t
      LEFT JOIN users u ON t.assigned_to = u.id
      LEFT JOIN workflow_metrics wm ON t.id = wm.task_id
      ORDER BY t.created_at DESC
    `);

        res.json({
            success: true,
            count: rows.length,
            data: rows
        });
    } catch (error) {
        console.error('Error fetching tasks:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch tasks'
        });
    }
};

// @desc    Get single task by ID
exports.getTaskById = async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT t.*, u.name as assigned_user, wm.efficiency_score, wm.delay_time
      FROM tasks t
      LEFT JOIN users u ON t.assigned_to = u.id
      LEFT JOIN workflow_metrics wm ON t.id = wm.task_id
      WHERE t.id = ?
    `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        res.json({
            success: true,
            data: rows[0]
        });
    } catch (error) {
        console.error('Error fetching task:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch task'
        });
    }
};

// @desc    Create new task
exports.createTask = async (req, res) => {
    try {
        const { title, description, assigned_to, priority } = req.body;

        // Validation
        if (!title) {
            return res.status(400).json({
                success: false,
                error: 'Title is required'
            });
        }

        const [result] = await db.query(
            'INSERT INTO tasks (title, description, assigned_to, priority, status) VALUES (?, ?, ?, ?, ?)',
            [title, description || null, assigned_to || null, priority || 'medium', 'pending']
        );

        // Get the newly created task
        const [newTask] = await db.query('SELECT * FROM tasks WHERE id = ?', [result.insertId]);

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: newTask[0]
        });
    } catch (error) {
        console.error('Error creating task:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create task'
        });
    }
};

// @desc    Update task
exports.updateTask = async (req, res) => {
    try {
        const { title, description, assigned_to, status, priority, start_time, end_time } = req.body;

        const [result] = await db.query(
            `UPDATE tasks SET 
        title = COALESCE(?, title),
        description = COALESCE(?, description),
        assigned_to = COALESCE(?, assigned_to),
        status = COALESCE(?, status),
        priority = COALESCE(?, priority),
        start_time = COALESCE(?, start_time),
        end_time = COALESCE(?, end_time)
      WHERE id = ?`,
            [title, description, assigned_to, status, priority, start_time, end_time, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        // Get updated task
        const [updatedTask] = await db.query('SELECT * FROM tasks WHERE id = ?', [req.params.id]);

        res.json({
            success: true,
            message: 'Task updated successfully',
            data: updatedTask[0]
        });
    } catch (error) {
        console.error('Error updating task:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update task'
        });
    }
};

// @desc    Delete task
exports.deleteTask = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        res.json({
            success: true,
            message: 'Task deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting task:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete task'
        });
    }
};
