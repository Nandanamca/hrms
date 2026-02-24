import React from 'react';
import '../styles/Table.css';
import employees from '../data/employees.json';

const EmployeeTable = () => {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td><strong>{emp.name}</strong></td>
              <td>{emp.dept}</td>
              <td>{emp.designation}</td>
              <td>
                <span className={`badge ${emp.status.toLowerCase().replace(' ', '-')}`}>
                  {emp.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;