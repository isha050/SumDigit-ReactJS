import { useState } from 'react';
import './App.css';

function App() {
  const [number, setNumber] = useState('');
  const [sum, setSum] = useState(null);
  const [digits, setDigits] = useState([]);

  const calculateSum = () => {
    if (number === '') {
      setSum(null);
      setDigits([]);
      return;
    }

    const numStr = number.replace(/[^0-9]/g, '');
    const digitArray = numStr.split('').map(d => parseInt(d));
    const total = digitArray.reduce((acc, curr) => acc + curr, 0);
    
    setDigits(digitArray);
    setSum(total);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^\d+$/.test(value)) {
      setNumber(value);
    }
  };

  const handleClear = () => {
    setNumber('');
    setSum(null);
    setDigits([]);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Digit Sum Calculator</h1>
        
        <div className="input-section">
          <input
            type="text"
            value={number}
            onChange={handleInputChange}
            placeholder="Enter a number"
            className="number-input"
          />
          
          <div className="button-group">
            <button onClick={calculateSum} className="btn btn-calculate">
              Calculate
            </button>
            <button onClick={handleClear} className="btn btn-clear">
              Clear
            </button>
          </div>
        </div>

        {sum !== null && (
          <div className="result-section">
            <div className="digits-display">
              <span className="label">Digits:</span>
              <div className="digits-container">
                {digits.map((digit, index) => (
                  <span key={index}>
                    <span className="digit">{digit}</span>
                    {index < digits.length - 1 && <span className="plus">+</span>}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="sum-display">
              <span className="sum-label">Sum:</span>
              <span className="sum-value">{sum}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;