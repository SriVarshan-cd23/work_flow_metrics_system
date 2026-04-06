const Metric = require('../models/Metric');
const Log = require('../models/Log');

// GET /api/metrics
exports.getAllMetrics = async (req, res) => {
  try {
    const metrics = await Metric.getAll();
    return res.json({ success: true, data: metrics });
  } catch (err) {
    console.error('getAllMetrics error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch metrics' });
  }
};

// GET /api/metrics/summary
exports.getSummary = async (req, res) => {
  try {
    const summary = await Metric.getSummary();
    return res.json({ success: true, data: summary });
  } catch (err) {
    console.error('getSummary error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch summary' });
  }
};

// GET /api/metrics/logs
exports.getLogs = async (req, res) => {
  try {
    const logs = await Log.getAll();
    return res.json({ success: true, data: logs });
  } catch (err) {
    console.error('getLogs error:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch logs' });
  }
};
