import React, { useState } from "react";
import SidePanel from "../Components/SidePanel";
import Header from "../Components/Header";
import "../Stylesheets/AdminReturnPage.css";

const AdminReturnPage = () => {
  const [returns, setReturns] = useState([
    {
      id: "#R-001",
      customer: "Amit Sharma",
      product: "Wireless Mouse",
      reason: "Defective item",
      status: "Pending",
      date: "2025-06-18",
    },
    {
      id: "#R-002",
      customer: "Sneha Kulkarni",
      product: "Bluetooth Speaker",
      reason: "Wrong item received",
      status: "Approved",
      date: "2025-06-17",
    },
    {
      id: "#R-003",
      customer: "Rahul Mehta",
      product: "Laptop Stand",
      reason: "No longer needed",
      status: "Rejected",
      date: "2025-06-15",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState("");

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
            {/* ...unchanged imports and component setup... */}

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
                <th>Customer</th>
                <th>Product</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredReturns.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.customer}</td>
                  <td>{r.product}</td>
                  <td>{r.reason}</td>
                  <td>
                    <span className={`badge ${r.status.toLowerCase()}`}>
                      {r.status}
                    </span>
                  </td>
                  <td>{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReturnPage;
