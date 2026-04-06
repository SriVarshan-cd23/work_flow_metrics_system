import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  BarChart3, 
  Activity, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  AlertCircle,
  FileBarChart,
  ArrowDownLeft,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import './Analytics.css';
import './TaskManager.css'; // Reuse table styles

const Analytics = () => {
  const [metrics, setMetrics] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricsRes, summaryRes] = await Promise.all([
          api.get('/metrics'),
          api.get('/metrics/summary')
        ]);
        setMetrics(metricsRes.data.data);
        setSummary(summaryRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="loading-container">
      <div className="loader"></div>
      <p>Analyzing metrics...</p>
    </div>
  );

  return (
    <div className="analytics-page">
      <header className="page-header">
        <div>
          <h1>Workflow Analytics</h1>
          <p>In-depth performance metrics and bottleneck identification</p>
        </div>
        <div className="header-actions">
          <button className="outline-btn">
            <FileBarChart size={18} /> Export Report
          </button>
        </div>
      </header>

      <div className="metrics-summary-grid stats-grid">
        <div className="stat-card glass border-primary">
          <div className="stat-content">
            <label>Avg. Completion Rate</label>
            <div className="value-group">
              <h3>{summary?.avg_completion || 0}%</h3>
              <span className="trend positive"><ArrowUpRight size={14} /> 4.2%</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: `${summary?.avg_completion || 0}%`, background: 'var(--primary)' }}></div>
            </div>
          </div>
        </div>
        
        <div className="stat-card glass border-success">
          <div className="stat-content">
            <label>Efficiency Score</label>
            <div className="value-group">
              <h3>{summary?.avg_efficiency || 0}</h3>
              <span className="trend positive"><ArrowUpRight size={14} /> 12</span>
            </div>
            <div className="status-label success">
              <TrendingUp size={14} />
              <span>{(summary?.avg_efficiency || 0) > 80 ? 'Excellent' : 'Growing'}</span>
            </div>
          </div>
        </div>

        <div className="stat-card glass border-warning">
          <div className="stat-content">
            <label>Total Delay Time</label>
            <div className="value-group">
              <h3>{summary?.total_delay || 0} hrs</h3>
              <span className="trend negative"><ArrowUpRight size={14} /> 2.1h</span>
            </div>
            <div className="status-label warning">
              <AlertCircle size={14} />
              <span>Needs Attention</span>
            </div>
          </div>
        </div>

        <div className="stat-card glass border-secondary">
          <div className="stat-content">
            <label>Active Workflows</label>
            <div className="value-group">
              <h3>{summary?.total_tasks || 0}</h3>
            </div>
            <p className="description">Live system data</p>
          </div>
        </div>
      </div>

      <div className="detailed-metrics glass section-card">
        <div className="section-header">
          <h3>Task-wise Performance</h3>
          <div className="filter-group">
            <span className="filter-label">Sort by:</span>
            <button className="text-btn">Efficiency <ChevronDown size={14} /></button>
          </div>
        </div>
        
        <div className="table-wrapper">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Task Title</th>
                <th>Completion Rate</th>
                <th>Efficiency</th>
                <th>Delay (hrs)</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map(m => (
                <tr key={m.id}>
                  <td className="font-semibold">{m.task_title}</td>
                  <td>
                    <div className="table-progress-cell">
                      <div className="progress-text">{m.completion_rate}%</div>
                      <div className="mini-progress-bg">
                        <div className="mini-progress-fill" style={{ width: `${m.completion_rate}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`score-badge ${m.efficiency_score > 80 ? 'high' : 'medium'}`}>
                      {m.efficiency_score}
                    </span>
                  </td>
                  <td className={m.delay_time > 0 ? 'text-danger' : 'text-success'}>
                    {m.delay_time}h
                  </td>
                  <td>
                    <div className="status-indicator-group">
                      <div className={`status-dot dot-${m.delay_time > 0 ? 'warning' : 'success'}`}></div>
                      <span>{m.delay_time > 0 ? 'Bottleneck' : 'Optimal'}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
