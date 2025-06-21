// src/pages/AdminRestock.js
import React, { useState } from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import "../Stylesheets/AdminRestock.css";

const AdminRestock = () => {
  const [restocks, setRestocks] = useState([
    {
      id: "#RS-101",
      product: "USB-C Charger",
      quantity: 50,
      supplier: "Tech Supply Co.",
      status: "Pending",
      date: "2025-06-15",
    },
    {
      id: "#RS-102",
      product: "Gaming Mouse",
      quantity: 100,
      supplier: "GadgetHouse",
      status: "Received",
      date: "2025-06-14",
    },
    {
      id: "#RS-103",
      product: "Laptop Cooling Pad",
      quantity: 70,
      supplier: "IT Parts Ltd.",
      status: "In Transit",
      date: "2025-06-13",
    },
  ]);

  return (
    <div className="admin-dashboard">
      <SidePanel active="Restocks" />
      <div className="main-section">
        <Header />
        <div className="dashboard-content admin-restock-content">
          <div className="restock-header-bar">
            <div className="restock-header-left">
              <h2>Restock Management</h2>
              <p className="sub-text">Track product restocking and supply statuses</p>
            </div>
            <div className="restock-header-actions">
              <button className="add-restock-btn">+ New Restock</button>
            </div>
          </div>

          <table className="restock-table">
            <thead>
              <tr>
                <th>Restock ID</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Supplier</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {restocks.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.product}</td>
                  <td>{r.quantity}</td>
                  <td>{r.supplier}</td>
                  <td>
                    <span className={`badge ${r.status.toLowerCase().replace(/ /g, '-')}`}>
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

export default AdminRestock;
