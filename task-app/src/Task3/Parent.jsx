import React, { useState } from 'react';
import ChildComponent from './Child';

export default function Parent() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [result, setResult] = useState(null);

  const handleOperation = (operator) => {
    let res = 0;
    if (operator === '+') res = parseFloat(num1) + parseFloat(num2);
    else if (operator === '-') res = parseFloat(num1) - parseFloat(num2);
    else if (operator === '*') res = parseFloat(num1) * parseFloat(num2);
    setResult(res);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>Math Operations</h2>
      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        style={{ marginRight: '10px' }}
      />
      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <ChildComponent
        num1={num1}
        num2={num2}
        handleOperation={handleOperation}
        result={result}
      />
    </div>
  );
}
