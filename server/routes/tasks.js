const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { taskValidation, statusValidation } = require('../middleware/validate');

// All task routes require authentication
router.use(protect);

// GET  /api/tasks           — list all tasks
router.get('/', taskController.getAllTasks);

// GET  /api/tasks/:id       — get one task
router.get('/:id', taskController.getTaskById);

// POST /api/tasks           — create task (title required)
router.post('/', taskValidation, taskController.createTask);

// PATCH /api/tasks/:id/status — status-only update (no title required)
router.patch('/:id/status', statusValidation, taskController.updateTaskStatus);

// PUT  /api/tasks/:id       — full update (title required)
router.put('/:id', taskValidation, taskController.updateTask);

// DELETE /api/tasks/:id     — delete task
router.delete('/:id', taskController.deleteTask);

module.exports = router;
