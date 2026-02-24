import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Stats from './components/Stats';
import EmployeeTable from './components/EmployeeTable';
import logo from './assets/college-logo.png'; 
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-container">
      <Sidebar isOpen={sidebarOpen} />
      
      <main className="main-content">
        <header className="main-header">
          <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>
          
          <div className="header-branding">
            <img src={logo} alt="SJCET Logo" className="header-logo" />
            <div className="header-text">
              <h1 className="college-name-main">ST. JOSEPH'S</h1>
              <p className="college-name-sub">COLLEGE OF ENGINEERING AND TECHNOLOGY,</p>
              <span className="location-text">- PALAI -</span>
              <div className="autonomous-badge">AUTONOMOUS</div>
            </div>
          </div>

          <div className="header-actions">
            <button className="notification-btn">
              <span className="bell-icon">🔔</span>
              <span className="badge-dot"></span>
            </button>
            
            <div className="admin-profile">
              <div className="admin-info">
                <span className="admin-name">Admin</span>
                <span className="admin-role">SJCET Palai</span>
              </div>
              <div className="admin-avatar">A</div>
            </div>
          </div>
        </header>

        <div className="dashboard-body">
          {/* Welcome Greeting with Current Date */}
          <div className="welcome-section">
            <div className="welcome-text">
              <h1>Welcome back, Admin</h1>
              <p>Here’s what’s happening at SJCET today.</p>
            </div>
            <div className="date-display">
              📅 {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>

          <Stats />
          
          <div className="table-header-actions">
            <h3>Staff Records</h3>
            <div className="search-box">
              <span>🔍</span>
              <input type="text" placeholder="Search by name or ID..." />
            </div>
          </div>

          <EmployeeTable />
        </div>
      </main>
    </div>
  );
}

export default App;