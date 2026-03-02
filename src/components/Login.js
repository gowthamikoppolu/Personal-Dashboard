import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Valid credentials
  const validCredentials = [
    { username: 'gowthami', password: '12345', role: 'User', avatar: '👩' },
    { username: 'admin', password: 'admin123', role: 'Admin', avatar: '👨‍💼' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const user = validCredentials.find(
        (cred) => cred.username === username && cred.password === password
      );

      if (user) {
        const userData = {
          username: user.username,
          role: user.role,
          avatar: user.avatar,
          loginTime: new Date().toLocaleString(),
        };
        onLogin(userData);
      } else {
        setError('Invalid username or password');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    // Simulate Google sign-in
    setTimeout(() => {
      const googleUser = {
        username: 'google_user',
        role: 'User',
        avatar: '👤',
        loginTime: new Date().toLocaleString(),
      };
      onLogin(googleUser);
    }, 1000);
  };

  return (
    <div className="login-wrapper">
      {/* Animated Background */}
      <div className="login-bg">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
        <div className="bg-shape bg-shape-3"></div>
        <div className="bg-shape bg-shape-4"></div>
      </div>

      {/* Floating Orbs */}
      <div className="floating-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="orb orb-4"></div>
      </div>

      {/* Main Container */}
      <div className="login-container">
        {/* Left Side - Branding */}
        <div className="login-brand">
          <div className="brand-content">
            <div className="brand-icon">
              <span className="icon">✨</span>
            </div>
            <h1 className="brand-title">Dashboard Pro</h1>
            <p className="brand-subtitle">Your Personal Command Center</p>
            
            <div className="brand-features">
              <div className="feature">
                <span className="feature-icon">📊</span>
                <span>Real-time Analytics</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🎯</span>
                <span>Smart Dashboard</span>
              </div>
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <span>Lightning Fast</span>
              </div>
            </div>

            <div className="brand-quote">
              <p>"The future of personal productivity"</p>
              <small>— Trusted by 10,000+ users</small>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-card">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Please enter your details to sign in</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label>Username</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={error ? 'error' : ''}
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={error ? 'error' : ''}
                />
              </div>
            </div>

            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                {error}
              </div>
            )}

            <div className="form-options">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="checkbox-text">Remember me for 30 days</span>
              </label>
              <a href="#" className="forgot-link">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              className={`login-button ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            <div className="divider">
              <span className="divider-text">or</span>
            </div>

            <button 
              type="button" 
              className="google-button"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="google-icon" />
              Continue with Google
            </button>
          </form>

          <div className="login-footer">
            {/* Demo Credentials - Clean and Subtle */}
            <div className="demo-hint">
              <span className="demo-icon">🔑</span>
              <span>Demo: gowthami / 12345</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;