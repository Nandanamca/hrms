import React from 'react';
import '../styles/Sidebar.css';

const Sidebar = ({ isOpen }) => {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <h3>SJCET HR</h3>
      </div>
      <ul className="sidebar-menu">
        <li className="active">Dashboard</li>
        <li>Employees</li>
        <li>Attendance</li>
        <li>Payroll</li>
        <li>Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;