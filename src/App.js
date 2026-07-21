import React, { useState } from 'react';
import './App.css';

function App() {
  const [costs, setCosts] = useState({
    annualRent: 0,
    chequePayments: 6,
    dewaDeposit: 0,
    chillerFee: 0,
    agencyFee: 0,
    airportTransfer: 0,
    utilities: 0,
    furniture: 0,
    other: 0
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCosts(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const costPerCheque = costs.annualRent / costs.chequePayments;
  const fixedCosts = costs.dewaDeposit + costs.chillerFee + costs.agencyFee + 
                     costs.airportTransfer + costs.utilities + costs.furniture + costs.other;
  const totalInitialCosts = costs.annualRent + fixedCosts;

  return (
    <div className="rental-calculator">
      <div className="header">
        <h1>🏠 Dubai House Rental Calculator</h1>
        <p>Track all initial moving costs and rental payments</p>
      </div>

      <div className="container">
        <div className="section">
          <h2>Rental & Payment Details</h2>
          
          <div className="input-group">
            <label>Annual Rent (AED)</label>
            <input
              type="number"
              name="annualRent"
              value={costs.annualRent}
              onChange={handleInputChange}
              placeholder="Enter annual rent"
            />
          </div>

          <div className="input-group">
            <label>Number of Cheques</label>
            <select 
              name="chequePayments" 
              value={costs.chequePayments}
              onChange={handleInputChange}
            >
              <option value="1">1 Cheque (Full Payment)</option>
              <option value="4">4 Cheques</option>
              <option value="6">6 Cheques</option>
              <option value="12">12 Cheques</option>
            </select>
          </div>

          {costs.annualRent > 0 && (
            <div className="info-box">
              <p>Each Cheque Amount: <strong>AED {costPerCheque.toLocaleString('en-US', {maximumFractionDigits: 2})}</strong></p>
            </div>
          )}
        </div>

        <div className="section">
          <h2>Deposits & Fees</h2>
          
          <div className="input-group">
            <label>DEWA Deposit (AED)</label>
            <input
              type="number"
              name="dewaDeposit"
              value={costs.dewaDeposit}
              onChange={handleInputChange}
              placeholder="Typical: 1,000 - 2,000 AED"
            />
            <small>Electricity & Water Authority deposit</small>
          </div>

          <div className="input-group">
            <label>Chiller Fee (AED)</label>
            <input
              type="number"
              name="chillerFee"
              value={costs.chillerFee}
              onChange={handleInputChange}
              placeholder="Typical: 500 - 1,500 AED"
            />
            <small>Annual AC chiller maintenance</small>
          </div>

          <div className="input-group">
            <label>Agency Commission (AED)</label>
            <input
              type="number"
              name="agencyFee"
              value={costs.agencyFee}
              onChange={handleInputChange}
              placeholder="Typical: 5% of annual rent"
            />
            <small>Real estate agent fee</small>
          </div>
        </div>

        <div className="section">
          <h2>Additional Setup Costs</h2>
          
          <div className="input-group">
            <label>Airport Transfer & Travel (AED)</label>
            <input
              type="number"
              name="airportTransfer"
              value={costs.airportTransfer}
              onChange={handleInputChange}
              placeholder="Optional"
            />
          </div>

          <div className="input-group">
            <label>Utilities Setup (AED)</label>
            <input
              type="number"
              name="utilities"
              value={costs.utilities}
              onChange={handleInputChange}
              placeholder="Internet, phone, etc."
            />
          </div>

          <div className="input-group">
            <label>Furniture & Furnishings (AED)</label>
            <input
              type="number"
              name="furniture"
              value={costs.furniture}
              onChange={handleInputChange}
              placeholder="Optional"
            />
          </div>

          <div className="input-group">
            <label>Other Costs (AED)</label>
            <input
              type="number"
              name="other"
              value={costs.other}
              onChange={handleInputChange}
              placeholder="Miscellaneous"
            />
          </div>
        </div>
      </div>

      <div className="summary">
        <h2>💰 Cost Breakdown</h2>
        
        <div className="summary-grid">
          <div className="summary-item rent">
            <span>Annual Rent</span>
            <strong>AED {costs.annualRent.toLocaleString('en-US', {maximumFractionDigits: 2})}</strong>
          </div>
          
          <div className="summary-item">
            <span>DEWA Deposit</span>
            <strong>AED {costs.dewaDeposit.toLocaleString('en-US', {maximumFractionDigits: 2})}</strong>
          </div>
          
          <div className="summary-item">
            <span>Chiller Fee</span>
            <strong>AED {costs.chillerFee.toLocaleString('en-US', {maximumFractionDigits: 2})}</strong>
          </div>
          
          <div className="summary-item">
            <span>Agency Fee</span>
            <strong>AED {costs.agencyFee.toLocaleString('en-US', {maximumFractionDigits: 2})}</strong>
          </div>
          
          <div className="summary-item">
            <span>Setup Costs</span>
            <strong>AED {(costs.airportTransfer + costs.utilities + costs.furniture + costs.other).toLocaleString('en-US', {maximumFractionDigits: 2})}</strong>
          </div>
          
          <div className="summary-item total">
            <span>Total Initial Investment</span>
            <strong>AED {totalInitialCosts.toLocaleString('en-US', {maximumFractionDigits: 2})}</strong>
          </div>
        </div>
      </div>

      {costs.annualRent > 0 && (
        <div className="payment-schedule">
          <h2>📅 Payment Schedule</h2>
          <table>
            <thead>
              <tr>
                <th>Cheque #</th>
                <th>Amount (AED)</th>
                <th>Months After Lease Start</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: costs.chequePayments }, (_, i) => (
                <tr key={i + 1}>
                  <td>Cheque {i + 1}</td>
                  <td>AED {costPerCheque.toLocaleString('en-US', {maximumFractionDigits: 2})}</td>
                  <td>{i === 0 ? 'On Signing' : `${i} months`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;