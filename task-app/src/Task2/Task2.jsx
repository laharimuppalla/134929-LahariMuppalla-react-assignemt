import React, { useState } from 'react';

export default function Task2() {
  const [empDetails, setEmpDetails] = useState([
    {
      name: 'Lahari',
      locaiton: 'Hyd',
      salary: 8000,
    },
    {
      name: 'Sriya',
      locaiton: 'BZA',
      salary: 7000,
    },
    {
      name: 'Bhavya',
      locaiton: 'BANG',
      salary: 9000,
    },
  ]);

  return (
    <div style={{ padding: '20px' }}>
      <table style={{ borderCollapse: 'separate', borderSpacing: 0, border: '3px double black', width: '60%', margin: 'auto', textAlign: 'center' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '2px double black', padding: '10px' }}>Name</th>
            <th style={{ border: '2px double black', padding: '10px' }}>Location</th>
            <th style={{ border: '2px double black', padding: '10px' }}>Salary</th>
          </tr>
        </thead>
        <tbody>
          {empDetails.map((emp, index) => (
            <tr key={index}>
              <td style={{ border: '2px double black', padding: '10px' }}>{emp.name}</td>
              <td style={{ border: '2px double black', padding: '10px' }}>{emp.locaiton}</td>
              <td style={{ border: '2px double black', padding: '10px' }}>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
