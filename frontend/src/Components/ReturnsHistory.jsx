import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ManagerSidePanel from '../Components/ManagerSidePanel';
import Header from '../Components/Header';
import '../Stylesheets/ReturnsHistory.css';

const ReturnsHistory = () => {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReturns = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/returns/my-returns", {
          withCredentials: true,
        });
        setReturns(res.data);
      } catch (err) {
        console.error("❌ Error fetching returns:", err);
        setError("Failed to load return history. Please login again.");
      } finally {
        setLoading(false);
      }
    };

    fetchReturns();
  }, []);

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Returns History" />
      <div className="main-section">
        <Header />
        <div className="returns-history-container fade-in">
          <h2>📄 Returns History</h2>

          {loading ? (
            <p>Loading returns...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : returns.length === 0 ? (
            <p>No return requests submitted yet.</p>
          ) : (
            <div className="return-history-list">
              {returns.map((entry) => (
                <div key={entry._id} className={`return-history-card ${entry.status.toLowerCase()}`}>
                  <div className="card-header">
                    <span className="request-id">#{entry._id.slice(-5).toUpperCase()}</span>
                    <span className={`status-badge ${entry.status.toLowerCase()}`}>{entry.status}</span>
                  </div>
                  <p><strong>Item:</strong> {entry.item}</p>
                  <p><strong>Reason:</strong> {entry.reason}</p>
                  <p><strong>Quantity:</strong> {entry.quantity}</p>
                  <p><strong>Date:</strong> {new Date(entry.date).toLocaleDateString()}</p>
                  <p><strong>Category:</strong> {entry.category}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReturnsHistory;
