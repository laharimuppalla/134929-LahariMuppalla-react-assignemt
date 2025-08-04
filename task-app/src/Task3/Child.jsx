import React from 'react';

export default function Child({ handleOperation, result }) {
  return (
    <div style={{ marginTop: '30px' }}>
      <button onClick={() => handleOperation('+')} style={{ marginRight: '10px' }}>+</button>
      <button onClick={() => handleOperation('-')} style={{ marginRight: '10px' }}>-</button>
      <button onClick={() => handleOperation('*')}>*</button>

      {result !== null && (
        <div style={{ marginTop: '20px', fontWeight: 'bold' }}>
          Result: {result}
        </div>
      )}
    </div>
  );
}
