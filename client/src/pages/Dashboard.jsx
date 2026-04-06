import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  ClipboardList, 
  CheckCircle2, 
  Zap, 
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ExternalLink,
  MoreVertical
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    avgEfficiency: 0,
    delayTime: 0
  });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [tasksRes, summaryRes] = await Promise.all([
          api.get('/tasks'),
          api.get('/metrics/summary')
        ]);
        
        setRecentTasks(tasksRes.data.data.slice(0, 5));
        
        const summary = summaryRes.data.data;
        setStats({
          totalTasks: summary.total_tasks || 0,
          completedTasks: tasksRes.data.data.filter(t => t.status === 'completed').length,
          avgEfficiency: summary.avg_efficiency || 0,
          delayTime: summary.total_delay || 0
        });
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="loading-container">
      <div className="loader"></div>
      <p>Building your dashboard...</p>
    </div>
  );

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1 className="welcome-text">Hi, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="subtitle">Here's what's happening with your workflows today.</p>
        </div>
        <div className="header-actions">
          <div className="date-badge">
            <Clock size={16} />
            <span>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <button className="primary-btn">
            New Task
          </button>
        </div>
      </header>

      <div className="stats-grid">
        <StatCard 
          icon={<ClipboardList size={22} />} 
          label="Total Tasks" 
          value={stats.totalTasks} 
          trend="+12%" 
          color="primary"
        />
        <StatCard 
          icon={<CheckCircle2 size={22} />} 
          label="Completed" 
          value={stats.completedTasks} 
          trend="+5%" 
          color="success"
        />
        <StatCard 
          icon={<Zap size={22} />} 
          label="Efficiency" 
          value={`${stats.avgEfficiency}%`} 
          trend="Stable" 
          color="secondary"
        />
        <StatCard 
          icon={<AlertTriangle size={22} />} 
          label="Delay Time" 
          value={`${stats.delayTime}h`} 
          trend="-2h" 
          color="warning"
        />
      </div>

      <div className="dashboard-grid">
        <div className="main-panel glass">
          <div className="section-header">
            <h3>Recent Activity</h3>
            <button className="text-btn">
              View All <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="activity-list">
            {recentTasks.map(task => (
              <div key={task.id} className="activity-item">
                <div className={`status-icon icon-${task.status}`}>
                  {task.status === 'completed' ? <CheckCircle2 size={18} /> : 
                   task.status === 'in_progress' ? <Zap size={18} /> : <Clock size={18} />}
                </div>
                <div className="activity-info">
                  <h4>{task.title}</h4>
                  <p>Assigned to {task.assigned_user || 'Unassigned'}</p>
                </div>
                <div className="activity-meta">
                  <span className={`badge-priority priority-${task.priority}`}>{task.priority}</span>
                  <button className="icon-only-btn"><MoreVertical size={16} /></button>
                </div>
              </div>
            ))}
            {recentTasks.length === 0 && (
              <div className="empty-state">
                <p>No recent activity found.</p>
              </div>
            )}
          </div>
        </div>

        <div className="side-panel glass">
          <div className="section-header">
            <h3>Workflow Efficiency</h3>
            <TrendingUp size={18} className="header-icon" />
          </div>
          <div className="chart-container">
            <div className="bar-chart">
              {[60, 80, 45, 90, 70, 85, 65].map((h, i) => (
                <div key={i} className="bar-wrapper">
                  <div className="bar-value" style={{ height: `${h}%` }}>
                    <div className="bar-tooltip">{h}%</div>
                  </div>
                  <span className="bar-label">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="panel-footer">
            <div className="performance-summary">
              <p>Your efficiency is up <strong>8%</strong> this week. Great job!</p>
            </div>
            <button className="outline-btn full-width">
              Full Analytics <ExternalLink size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, trend, color }) => (
  <div className={`stat-card glass border-${color}`}>
    <div className={`icon-wrapper color-${color}`}>
      {icon}
    </div>
    <div className="stat-content">
      <label>{label}</label>
      <h3>{value}</h3>
      <span className="trend">{trend}</span>
    </div>
  </div>
);

export default Dashboard;
