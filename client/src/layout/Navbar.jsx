import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
    Sun, 
    Moon, 
    Bell, 
    ChevronDown, 
    LogOut,
    Search,
    User as UserIcon
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isDark, setIsDark] = useState(true);
    const { user, logout } = useAuth();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    return (
        <header className="navbar glass">
            <div className="navbar-left">
                <div className="search-container">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="Search tasks, metrics..." />
                </div>
            </div>

            <div className="navbar-right">
                <button
                    className="icon-btn theme-toggle"
                    onClick={() => setIsDark(!isDark)}
                    title="Toggle theme"
                >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="icon-btn notification-icon">
                    <Bell size={20} />
                    <span className="badge">3</span>
                </div>

                <div className="profile-container">
                    <div 
                        className="profile-trigger"
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                    >
                        <div className="profile-avatar">
                            <UserIcon size={18} />
                        </div>
                        <span className="profile-name">{user?.name || 'User'}</span>
                        <ChevronDown size={14} />
                    </div>

                    {showProfileMenu && (
                        <div className="profile-menu glass">
                            <div className="menu-header">
                                <p className="menu-name">{user?.name}</p>
                                <p className="menu-email">{user?.email}</p>
                            </div>
                            <hr className="menu-divider" />
                            <button className="menu-item">
                                <UserIcon size={16} />
                                Profile Settings
                            </button>
                            <button onClick={logout} className="menu-item logout">
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
