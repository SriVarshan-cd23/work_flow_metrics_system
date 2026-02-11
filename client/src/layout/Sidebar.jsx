import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(true);

    const menuItems = [
        { path: '/dashboard', icon: '📊', label: 'Dashboard' },
        { path: '/tasks', icon: '📋', label: 'Tasks' },
        { path: '/analytics', icon: '📈', label: 'Analytics' },
        { path: '/users', icon: '👥', label: 'Users' },
        { path: '/settings', icon: '⚙️', label: 'Settings' }
    ];

    return (
        <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
            <div className="sidebar-header">
                <h2>🔷 Workflow</h2>
                <button
                    className="toggle-btn"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? '◁' : '▷'}
                </button>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="icon">{item.icon}</span>
                        {isOpen && <span className="label">{item.label}</span>}
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                {isOpen && (
                    <div className="user-info">
                        <div className="user-avatar">JD</div>
                        <div className="user-details">
                            <p className="user-name">John Doe</p>
                            <p className="user-role">Manager</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
