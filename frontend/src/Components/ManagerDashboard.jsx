import React from 'react';
import '../Stylesheets/ManagerDashboard.css';

const ManagerDashboard = () => {
  return (
    <div className="manager-dashboard">
      <h2 className="dashboard-title">Dashboard</h2>
      
      <div className="dashboard-grid">
        <div className="dashboard-card sales">
          <h3>Total Sales</h3>
          <p>$45,200</p>
        </div>

        <div className="dashboard-card top-products">
          <h3>Top Sold Products</h3>
          <ul>
            <li>Wireless Mouse</li>
            <li>Bluetooth Speaker</li>
            <li>USB-C Cable</li>
          </ul>
        </div>

        <div className="dashboard-card low-stock">
          <h3>Low Stock Items</h3>
          <ul>
            <li>HDMI Adapter (5 left)</li>
            <li>Laptop Stand (3 left)</li>
          </ul>
        </div>

        <div className="dashboard-card last-month">
          <h3>Last Month's Sales</h3>
          <p>$38,750</p>
        </div>

        <div className="dashboard-card other-stats">
          <h3>Other Stats</h3>
          <p>Returns: 4%</p>
          <p>New Customers: 127</p>
        </div>

        <div className="dashboard-card avg-order">
          <h3>Avg. Order Value</h3>
          <p>$78.32</p>
        </div>

        <div className="dashboard-card pending-orders">
          <h3>Pending Orders</h3>
          <p>24</p>
        </div>

        <div className="dashboard-card satisfaction">
          <h3>Customer Satisfaction</h3>
          <p>92%</p>
        </div>

        <div className="dashboard-card signups">
          <h3>New Signups (30 days)</h3>
          <p>302</p>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;