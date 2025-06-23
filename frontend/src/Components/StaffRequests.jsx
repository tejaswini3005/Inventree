// StaffRequests.js
import React, { useState } from 'react';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';
import '../Stylesheets/StaffRequests.css';

const StaffRequests = () => {
  const [requests, setRequests] = useState([]);
  const [formData, setFormData] = useState({
    item: '',
    quantity: '',
    reason: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { item, quantity, reason } = formData;
    if (item && quantity && reason) {
      const newRequest = {
        id: `REQ-${Date.now()}`,
        ...formData,
        status: 'Pending'
      };
      setRequests([newRequest, ...requests]);
      setFormData({ item: '', quantity: '', reason: '' });
    }
  };

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Requests" />
      <div className="main-section">
        <Header />
        <div className="staff-requests-container fade-in">
          <h2>Request a Product</h2>

          <div className="request-form">
            <input
              type="text"
              name="item"
              placeholder="Item Name"
              value={formData.item}
              onChange={handleChange}
            />
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={handleChange}
            />
            <input
              type="text"
              name="reason"
              placeholder="Reason for Request"
              value={formData.reason}
              onChange={handleChange}
            />
            <button onClick={handleSubmit}>Submit Request</button>
          </div>

          <div className="request-list">
            {requests.length > 0 ? (
              requests.map(req => (
                <div key={req.id} className="request-card">
                  <p><strong>ID:</strong> {req.id}</p>
                  <p><strong>Item:</strong> {req.item}</p>
                  <p><strong>Quantity:</strong> {req.quantity}</p>
                  <p><strong>Reason:</strong> {req.reason}</p>
                  <p><strong>Status:</strong> <span className={`status ${req.status.toLowerCase()}`}>{req.status}</span></p>
                </div>
              ))
            ) : (
              <div className="no-requests">No requests submitted yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffRequests;
