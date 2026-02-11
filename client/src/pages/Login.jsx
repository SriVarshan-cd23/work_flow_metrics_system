import './Login.css';

const Login = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Will implement actual authentication in Phase 2
        console.log('Login form submitted');
        window.location.href = '/dashboard';
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>🔷 Workflow Metrics</h1>
                    <p>Login to Dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="••••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Login →
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
