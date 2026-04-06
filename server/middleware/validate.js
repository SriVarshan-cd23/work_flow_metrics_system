const { validationResult, body } = require('express-validator');

// Run validation and return errors if any
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};

// Auth: register / login
const authValidation = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  validate
];

// Task: create / full update (title required)
const taskValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Priority must be low, medium, or high'),
  body('status').optional().isIn(['pending', 'in_progress', 'completed', 'delayed']).withMessage('Invalid status value'),
  validate
];

// Status-only update (PATCH) — no title required
const statusValidation = [
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(['pending', 'in_progress', 'completed', 'delayed']).withMessage('Status must be pending, in_progress, completed, or delayed'),
  validate
];

module.exports = { authValidation, taskValidation, statusValidation };
