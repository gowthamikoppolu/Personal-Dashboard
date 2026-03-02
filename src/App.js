import React, { useState } from 'react';
import Clock from './components/Clock';
import Greeting from './components/Greeting';
import QuickNotes from './components/QuickNotes';
import LinksGrid from './components/LinksGrid';
import ThemeToggle from './components/ThemeToggle';
import Login from './components/Login';
import WeatherWidget from './components/WeatherWidget';
import QuoteWidget from './components/QuoteWidget';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('dashboardUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('dashboardUser');
  };

  React.useEffect(() => {
    const storedUser = localStorage.getItem('dashboardUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="gradient-bg">
        <div className="gradient-1"></div>
        <div className="gradient-2"></div>
        <div className="gradient-3"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="dashboard">
        {/* Header with Glass Effect */}
        <header className="glass-header">
          <div className="logo-area">
            <div className="logo-icon">✨</div>
            <div className="logo-text">
              <h2>Dashboard</h2>
              <span className="logo-badge">Pro</span>
            </div>
          </div>

          <div className="header-right">
            <div className="user-profile">
              <div className="user-avatar">
                {user?.username.charAt(0).toUpperCase()}
                <span className="online-indicator"></span>
              </div>
              <div className="user-info">
                <span className="user-name">{user?.username}</span>
                <span className="user-role">{user?.role}</span>
              </div>
            </div>
            <ThemeToggle />
            <button onClick={handleLogout} className="logout-btn-glass">
              <span>🚪</span>
              Logout
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          {/* Welcome Section */}
          <div className="welcome-section">
            <Greeting />
            <div className="date-badge">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card glass">
              <div className="stat-icon">📝</div>
              <div className="stat-info">
                <h4>Notes</h4>
                <p>5 Active</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">🔗</div>
              <div className="stat-info">
                <h4>Links</h4>
                <p>6 Saved</p>
              </div>
            </div>
            <div className="stat-card glass">
              <div className="stat-icon">⏰</div>
              <div className="stat-info">
                <h4>Focus Time</h4>
                <p>2.5 hrs</p>
              </div>
            </div>
          </div>

          {/* Clock Widget */}
          <div className="clock-wrapper">
            <Clock />
          </div>

          {/* Main Dashboard Grid */}
          <div className="dashboard-grid">
            <div className="grid-item glass">
              <QuickNotes />
            </div>
            <div className="grid-item glass">
              <LinksGrid />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;