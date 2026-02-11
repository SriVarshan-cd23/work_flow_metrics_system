import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isDark, setIsDark] = useState(true);

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <h1>Dashboard</h1>
            </div>

            <div className="navbar-right">
                <button
                    className="theme-toggle"
                    onClick={() => setIsDark(!isDark)}
                    title="Toggle theme"
                >
                    {isDark ? '☀️' : '🌙'}
                </button>

                <div className="notification-icon">
                    🔔
                    <span className="badge">3</span>
                </div>

                <div className="profile-dropdown">
                    <span>John Doe ▼</span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
