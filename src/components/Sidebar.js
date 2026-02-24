import React from 'react';
import '../styles/Sidebar.css';

const Sidebar = ({ isOpen }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header-placeholder">
        <h3>HRMS Portal</h3>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          <li className="nav-item active">
            <span className="icon">📊</span> Dashboard
          </li>
          <li className="nav-item">
            <span className="icon">👥</span> Employees
          </li>
          <li className="nav-item">
            <span className="icon">📅</span> Attendance
          </li>
          <li className="nav-item">
            <span className="icon">💰</span> Payroll
          </li>
          <li className="nav-item">
            <span className="icon">⚙️</span> Settings
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <p>© 2026 SJCET Palai</p>
      </div>
    </div>
  );
};

export default Sidebar;