const express = require('express');
const router = express.Router();
const metricController = require('../controllers/metricController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// GET /api/metrics           — all metrics
router.get('/', metricController.getAllMetrics);

// GET /api/metrics/summary   — dashboard summary stats
router.get('/summary', metricController.getSummary);

// GET /api/metrics/logs      — activity logs (managers + admins only)
router.get('/logs', authorize('manager', 'admin'), metricController.getLogs);

module.exports = router;
