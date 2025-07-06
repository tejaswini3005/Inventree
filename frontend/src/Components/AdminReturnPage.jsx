import React, { useState, useEffect } from "react";
import axios from "axios";
import SidePanel from "../Components/SidePanel";
import Header from "../Components/Header";
import "../Stylesheets/AdminReturnPage.css";

const AdminReturnPage = () => {
  const [returns, setReturns] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [updatingId, setUpdatingId] = useState(null); 

  useEffect(() => {
    const fetchReturns = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/returns/all", {
          withCredentials: true,
        });
        setReturns(res.data);
      } catch (err) {
        console.error("❌ Error fetching returns:", err);
        alert("Failed to load return requests");
      }
    };
    fetchReturns();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      const res = await axios.patch(
        `http://localhost:5000/api/returns/status/${id}`,
        { status: newStatus },
        { withCredentials: true }
      );

      setReturns((prev) =>
        prev.map((r) => (r._id === id ? res.data : r))
      );
    } catch (err) {
      console.error("❌ Error updating return status:", err);
      alert("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredReturns = filterStatus
    ? returns.filter((r) => r.status === filterStatus)
    : returns;

  return (
    <div className="admin-dashboard">
      <SidePanel active="Returns" />
      <div className="main-section">
        <Header />

        <div className="dashboard-content admin-returns-content">
          <div className="returns-header-bar">
            <div className="returns-header-left">
              <h2>Return Requests</h2>
              <p className="sub-text">Manage all product returns and statuses</p>
            </div>

            <div className="returns-header-actions">
              <select
                className="filter-dropdown"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <table className="returns-table">
            <thead>
              <tr>
                <th>Return ID</th>
                <th>Manager</th>
                <th>Product</th>
                <th>Reason</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReturns.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-message">
                    🚫 No return requests found for selected filter.
                  </td>
                </tr>
              ) : (
                filteredReturns.map((r) => (
                  <tr key={r._id}>
                    <td>#{r._id.slice(-6).toUpperCase()}</td>
                    <td>{r.managerId?.name || "—"}</td>
                    <td>{r.item || "—"}</td>
                    <td>{r.reason}</td>
                    <td>{r.quantity}</td>
                    <td>
                      <span className={`badge ${r.status.toLowerCase()}`}>
                        {r.status}
                      </span>
                    </td>
                    <td>{new Date(r.date).toLocaleDateString("en-IN")}</td>
                    <td>
                      {r.status === "Pending" && (
                        <div className="action-buttons">
                          <button
                            className="approve-btn"
                            disabled={updatingId === r._id}
                            onClick={() => updateStatus(r._id, "Approved")}
                          >
                            Approved
                          </button>
                          <button
                            className="reject-btn"
                            disabled={updatingId === r._id}
                            onClick={() => updateStatus(r._id, "Rejected")}
                          >
                            Rejected
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReturnPage;
