import { useEffect, useState } from 'react';
import { taskAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        total: 0,
        completed: 0,
        avgEfficiency: 0
    });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await taskAPI.getAllTasks();
            if (response.success) {
                setTasks(response.data);
                calculateStats(response.data);
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = (taskData) => {
        const total = taskData.length;
        const completed = taskData.filter(t => t.status === 'completed').length;
        const efficiencies = taskData
            .filter(t => t.efficiency_score)
            .map(t => t.efficiency_score);
        const avgEfficiency = efficiencies.length > 0
            ? (efficiencies.reduce((a, b) => a + b, 0) / efficiencies.length).toFixed(1)
            : 0;

        setStats({ total, completed, avgEfficiency });
    };

    return (
        <div className="dashboard">
            <h1 className="dashboard-title">Dashboard Overview</h1>

            {/* Analytics Cards */}
            <div className="analytics-cards">
                <div className="card">
                    <div className="card-header">Total Tasks</div>
                    <div className="card-value">{stats.total}</div>
                </div>

                <div className="card">
                    <div className="card-header">Completed Tasks</div>
                    <div className="card-value">{stats.completed}</div>
                </div>

                <div className="card">
                    <div className="card-header">Avg Efficiency Score</div>
                    <div className="card-value">{stats.avgEfficiency}%</div>
                </div>
            </div>

            {/* Recent Tasks */}
            <div className="recent-tasks">
                <h2>Recent Tasks</h2>
                {loading ? (
                    <p>Loading tasks...</p>
                ) : tasks.length === 0 ? (
                    <p className="empty-state">No tasks found. Create your first task!</p>
                ) : (
                    <div className="task-list">
                        {tasks.slice(0, 10).map((task) => (
                            <div key={task.id} className="task-item">
                                <div className="task-status">
                                    {task.status === 'completed' ? '✅' :
                                        task.status === 'in_progress' ? '⏳' : '🔴'}
                                </div>
                                <div className="task-details">
                                    <h3>{task.title}</h3>
                                    <p>{task.description || 'No description'}</p>
                                </div>
                                <div className="task-meta">
                                    <span className={`priority priority-${task.priority}`}>
                                        {task.priority}
                                    </span>
                                    {task.efficiency_score && (
                                        <span className="efficiency">{task.efficiency_score}%</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
