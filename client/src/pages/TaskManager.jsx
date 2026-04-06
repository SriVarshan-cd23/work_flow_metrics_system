import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  User as UserIcon,
  AlertCircle,
  CheckCircle,
  Clock,
  ChevronDown,
  ClipboardList
} from 'lucide-react';
import './TaskManager.css';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assigned_to: ''
  });
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) {
      console.error('Users fetch failed', err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post('/tasks', formData);
      }
      setFormData({ title: '', description: '', priority: 'medium', assigned_to: '' });
      setShowForm(false);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setFormData({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      assigned_to: task.assigned_to || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/tasks/${id}/status`, { status });
      fetchTasks();
    } catch (err) {
      console.error('Status update failed:', err?.response?.data || err);
    }
  };

  if (loading) return (
    <div className="loading-container">
      <div className="loader"></div>
      <p>Loading tasks...</p>
    </div>
  );

  return (
    <div className="task-manager">
      <header className="page-header">
        <div>
          <h1>Task Manager</h1>
          <p>Organize, track, and manage your team's workflow</p>
        </div>
        <button 
          className="primary-btn"
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) setEditingId(null);
          }}
        >
          {showForm ? 'Cancel' : <><Plus size={18} /> New Task</>}
        </button>
      </header>

      {showForm && (
        <div className="task-form-overlay">
          <div className="task-form-card glass">
            <h3>{editingId ? 'Edit Task' : 'Create New Task'}</h3>
            <form onSubmit={handleSubmit} className="premium-form">
              <div className="form-group">
                <label>Task Title</label>
                <input 
                  type="text" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange} 
                  required 
                  placeholder="What needs to be done?"
                />
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange}
                  placeholder="Add more details about this task..."
                  rows={3}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Priority</label>
                  <select name="priority" value={formData.priority} onChange={handleChange}>
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Assign To</label>
                  <select name="assigned_to" value={formData.assigned_to} onChange={handleChange}>
                    <option value="">Unassigned</option>
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="primary-btn full-width">
                  {editingId ? 'Update Task' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="list-container glass">
        <div className="list-header">
          <div className="list-search">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search tasks..." />
          </div>
          <div className="list-actions">
            <button className="icon-btn"><Filter size={18} /></button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Task Details</th>
                <th>Assignee</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td className="task-main-cell">
                    <div className="task-title-group">
                      <span className="task-title">{task.title}</span>
                      {task.description && <p className="task-desc">{task.description}</p>}
                    </div>
                  </td>
                  <td>
                    <div className="assignee-cell">
                      <div className="mini-avatar">
                        <UserIcon size={14} />
                      </div>
                      <span>{task.assigned_user || 'Unassigned'}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge-priority priority-${task.priority}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <div className="status-dropdown-wrapper">
                      <select 
                        value={task.status} 
                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                        className={`status-pill pill-${task.status}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="delayed">Delayed</option>
                      </select>
                      <ChevronDown size={14} className="dropdown-arrow" />
                    </div>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button onClick={() => handleEdit(task)} className="icon-btn sm" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(task.id)} className="icon-btn sm danger" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {tasks.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-row">
                    <div className="empty-state">
                      <ClipboardList size={40} className="empty-icon" />
                      <p>No tasks found. Create one to get started!</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TaskManager;
