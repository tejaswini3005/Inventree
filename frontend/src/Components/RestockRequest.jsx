// src/pages/RestockRequest.js
import React, { useState } from 'react';
import ManagerSidePanel from '../Components/ManagerSidePanel';
import Header from '../Components/Header';
import '../Stylesheets/RestockRequest.css';

const RestockRequest = () => {
  const [requests, setRequests] = useState([]);
  const [formData, setFormData] = useState({
    item: '',
    quantity: '',
    expectedDate: '',
    remarks: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { item, quantity } = formData;
    if (item && quantity) {
      setRequests([
        ...requests,
        {
          ...formData,
          id: `REQ${Date.now()}`,
          status: 'Pending',
        },
      ]);
      setFormData({
        item: '',
        quantity: '',
        expectedDate: '',
        remarks: '',
      });
    }
  };

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Restock" />
      <div className="main-section">
        <Header />
        <div className="restock-request-container fade-in">
          <h2>📦 Request for Restock</h2>

          <div className="restock-form">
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
              type="date"
              name="expectedDate"
              placeholder="Expected Date"
              value={formData.expectedDate}
              onChange={handleChange}
            />
            <input
              type="text"
              name="remarks"
              placeholder="Remarks (optional)"
              value={formData.remarks}
              onChange={handleChange}
            />
            <button onClick={handleSubmit}>➕ Submit Request</button>
          </div>

          <div className="restock-list">
            {requests.map((req) => (
              <div key={req.id} className="restock-card">
                <div className="card-header">
                  <span className="request-id">#{req.id}</span>
                  <span className="status-badge">{req.status}</span>
                </div>
                <p><strong>Item:</strong> {req.item}</p>
                <p><strong>Quantity:</strong> {req.quantity}</p>
                {req.expectedDate && <p><strong>Expected Date:</strong> {req.expectedDate}</p>}
                {req.remarks && <p><strong>Remarks:</strong> {req.remarks}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestockRequest;
