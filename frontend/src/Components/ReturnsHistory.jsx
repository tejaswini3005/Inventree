// src/pages/ReturnsHistory.js
import React from 'react';
import ManagerSidePanel from '../Components/ManagerSidePanel';
import Header from '../Components/Header';
import '../Stylesheets/ReturnsHistory.css';

const ReturnsHistory = () => {
  const data = [
    { id: 'R001', item: 'Mouse', reason: 'Broken', status: 'Approved', date: '2025-06-10' },
    { id: 'R002', item: 'Keyboard', reason: 'Not Working', status: 'Pending', date: '2025-06-15' },
    { id: 'R003', item: 'Cable', reason: 'Damaged', status: 'Rejected', date: '2025-06-18' },
  ];

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Returns History" />
      <div className="main-section">
        <Header />
        <div className="returns-history-container fade-in">
          <h2>📄 Returns History</h2>
          <div className="return-history-list">
            {data.map((entry) => (
              <div key={entry.id} className={`return-history-card ${entry.status.toLowerCase()}`}>
                <div className="card-header">
                  <span className="request-id">#{entry.id}</span>
                  <span className={`status-badge ${entry.status.toLowerCase()}`}>{entry.status}</span>
                </div>
                <p><strong>Item:</strong> {entry.item}</p>
                <p><strong>Reason:</strong> {entry.reason}</p>
                <p><strong>Date:</strong> {entry.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnsHistory;
