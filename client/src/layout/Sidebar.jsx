import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    LayoutDashboard, 
    ClipboardList, 
    BarChart3, 
    Users, 
    Settings, 
    LogOut, 
    ChevronLeft, 
    ChevronRight,
    Hexagon
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(true);
    const { user, logout } = useAuth();

    const menuItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/tasks', icon: ClipboardList, label: 'Tasks' },
        { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    ];

    if (user?.role === 'manager') {
        menuItems.push({ path: '/users', icon: Users, label: 'Users' });
    }

    menuItems.push({ path: '/settings', icon: Settings, label: 'Settings' });

    return (
        <aside className={`sidebar ${isOpen ? 'open' : 'closed'} glass`}>
            <div className="sidebar-header">
                <div className="logo-container">
                    <Hexagon className="logo-icon" size={28} />
                    {isOpen && <h2 className="logo-text">Workflow</h2>}
                </div>
                <button
                    className="toggle-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                >
                    {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </button>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                            {isOpen && <span className="label">{item.label}</span>}
                            {isActive && <div className="active-indicator"></div>}
                        </Link>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                {isOpen && (
                    <div className="user-info">
                        <div className="user-avatar-container">
                            <div className="user-avatar">{user?.name?.charAt(0) || 'U'}</div>
                            <div className="status-indicator online"></div>
                        </div>
                        <div className="user-details">
                            <p className="user-name">{user?.name}</p>
                            <p className="user-role">{user?.role}</p>
                        </div>
                    </div>
                )}
                <button className="logout-btn" onClick={logout}>
                   <LogOut size={20} />
                   {isOpen && <span className="label">Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
