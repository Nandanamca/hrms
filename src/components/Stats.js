import React from 'react';
import '../styles/Stats.css';

const Stats = () => {
  return (
    <div className="stats-grid">
      <div className="stat-card"><h3>Total Employees</h3><p>150</p></div>
      <div className="stat-card"><h3>Present Today</h3><p>132</p></div>
      <div className="stat-card"><h3>On Leave</h3><p>18</p></div>
    </div>
  );
};
export default Stats;