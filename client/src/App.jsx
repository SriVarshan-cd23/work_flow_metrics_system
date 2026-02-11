import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './layout/Sidebar';
import Navbar from './layout/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import './App.css';

function App() {
  // For Phase 1, we'll use a simple check (will be replaced with proper auth in Phase 2)
  const isAuthenticated = window.location.pathname !== '/login';

  if (!isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="app">
        <Sidebar />
        <div className="main-content">
          <Navbar />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tasks" element={<div className="placeholder">Tasks Page (Phase 2)</div>} />
              <Route path="/analytics" element={<div className="placeholder">Analytics Page (Phase 2)</div>} />
              <Route path="/users" element={<div className="placeholder">Users Page (Phase 2)</div>} />
              <Route path="/settings" element={<div className="placeholder">Settings Page (Phase 2)</div>} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
