const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// GET /api/users   — list all users (for task assignment dropdown)
router.get('/', async (req, res) => {
  try {
    const users = await User.getAll();
    return res.json({ success: true, data: users });
  } catch (err) {
    console.error('getUsers error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch users' });
  }
});

// GET /api/users/:id
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    return res.json({ success: true, data: user });
  } catch (err) {
    console.error('getUser error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch user' });
  }
});

module.exports = router;
