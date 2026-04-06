const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { authValidation } = require('../middleware/validate');

// POST /api/auth/register
router.post('/register', authValidation, authController.register);

// POST /api/auth/login
router.post('/login', authValidation, authController.login);

// GET /api/auth/profile
router.get('/profile', protect, authController.getProfile);

module.exports = router;
