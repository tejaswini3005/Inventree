// src/pages/ReturnRequests.js
import React, { useState } from 'react';
import ManagerSidePanel from '../Components/ManagerSidePanel';
import Header from '../Components/Header';
import '../Stylesheets/ReturnRequests.css';

const ReturnRequests = () => {
  const [formData, setFormData] = useState({ item: '', reason: '', quantity: '', date: '' });
  const [requests, setRequests] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { item, reason, quantity, date } = formData;
    if (item && reason) {
      setRequests([
        ...requests,
        {
          ...formData,
          id: `RR${Date.now()}`,
          status: 'Pending',
        },
      ]);
      setFormData({ item: '', reason: '', quantity: '', date: '' });
    }
  };

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Returns" />
      <div className="main-section">
        <Header />
        <div className="return-requests-container fade-in">
          <h2>📦 Request Item Return</h2>
          <div className="return-request-form">
            <input type="text" name="item" placeholder="Item Name" value={formData.item} onChange={handleChange} />
            <input type="text" name="reason" placeholder="Reason for Return" value={formData.reason} onChange={handleChange} />
            <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} />
            <input type="date" name="date" value={formData.date} onChange={handleChange} />
            <button onClick={handleSubmit}>➕ Submit</button>
          </div>

          <div className="submitted-requests">
            {requests.map((req) => (
              <div key={req.id} className="submitted-request-card">
                <div className="card-header">
                  <span className="status-badge">{req.status}</span>
                  <span className="request-id">#{req.id}</span>
                </div>
                <p><strong>Item:</strong> {req.item}</p>
                <p><strong>Reason:</strong> {req.reason}</p>
                {req.quantity && <p><strong>Quantity:</strong> {req.quantity}</p>}
                {req.date && <p><strong>Date:</strong> {req.date}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnRequests;
