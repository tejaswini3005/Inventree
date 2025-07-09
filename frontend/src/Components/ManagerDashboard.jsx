import React, { useEffect, useState } from 'react';
import '../Stylesheets/ManagerDashboard.css';
import { getManagerDashboardData } from '../api/ManagerDashboardAPI';

const ManagerDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getManagerDashboardData()
      .then(setData)
      .catch(err => console.error('Dashboard fetch failed:', err));
  }, []);

  if (!data) return <p className="loading">Loading dashboard...</p>;

  return (
    <div className="manager-dashboard">
      <h2 className="dashboard-title">Dashboard</h2>

      <div className="dashboard-grid">
        <div className="dashboard-card sales">
          <h3>Total Sales</h3>
          <p>${data.totalSales.toLocaleString()}</p>
        </div>

        <div className="dashboard-card pending-orders">
          <h3>Pending Orders</h3>
          <p>{data.pendingOrders}</p>
        </div>

        <div className="dashboard-card top-products">
          <h3>Top Sold Products</h3>
          <ul>{data.topProducts.map((prod, i) => <li key={i}>{prod}</li>)}</ul>
        </div>

        <div className="dashboard-card low-stock">
          <h3>Low Stock Items</h3>
          <ul>{data.lowStockItems.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>

        <div className="dashboard-card completed-orders">
          <h3>Completed Orders</h3>
        
          <p>Total Products: {data.totalProducts}</p>
          <p>Returns: {data.returns}</p>
          
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
