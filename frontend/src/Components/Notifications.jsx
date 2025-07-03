import React, { useEffect, useState } from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import axios from "axios";
import "../Stylesheets/Notifications.css";

const Notifications = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/pending-requests");
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching pending requests", err);
    }
  };

  const approveRequest = async (id) => {
    try {
      await axios.post(`http://localhost:5000/admin/approve-request/${id}`);
      alert("✅ Request approved!");
      fetchRequests();
    } catch (err) {
      alert("Error approving request");
    }
  };

  const rejectRequest = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/admin/reject-request/${id}`);
      alert("❌ Request rejected!");
      fetchRequests();
    } catch (err) {
      alert("Error rejecting request");
    }
  };

  return (
    <div className="admin-dashboard">
      <SidePanel active="Notifications" />
      <div className="main-section">
        <Header />
        <div className="dashboard-content">
          <h2 className="section-title">Pending Store Manager Requests</h2>
          {requests.length === 0 ? (
            <p>No pending requests.</p>
          ) : (
            <div className="notifications-list">
              {requests.map((req) => (
                <div key={req._id} className="notification-card">
                  <div className="message">
                    <strong>{req.managerName}</strong> has requested to register a new store:{" "}
                    <strong>{req.storeName}</strong>
                    <p><b>Email:</b> {req.email}</p>
                    <p><b>Phone:</b> {req.phone}</p>
                    <p><b>Address:</b> {req.storeAddress}</p>
                  </div>
                  <div className="actions">
                    <button onClick={() => approveRequest(req._id)} className="approve-btn">Approve</button>
                    <button onClick={() => rejectRequest(req._id)} className="reject-btn">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
