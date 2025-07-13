// import React, { useEffect, useState } from 'react';
// import '../Stylesheets/ManagerDashboard.css';
// import { getManagerDashboardData } from '../api/ManagerDashboardAPI';

// const ManagerDashboard = () => {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     getManagerDashboardData()
//       .then(setData)
//       .catch(err => console.error('Dashboard fetch failed:', err));
//   }, []);

//   if (!data) return <p className="loading">Loading dashboard...</p>;

//   return (
//     <div className="manager-dashboard">
//       <h2 className="dashboard-title">Dashboard</h2>

//       <div className="dashboard-grid">
//         <div className="dashboard-card sales">
//           <h3>Total Sales</h3>
//           <p>${data.totalSales.toLocaleString()}</p>
//         </div>

//         <div className="dashboard-card pending-orders">
//           <h3>Pending Orders</h3>
//           <p>{data.pendingOrders}</p>
//         </div>

//         <div className="dashboard-card top-products">
//           <h3>Top Sold Products</h3>
//           <ul>{data.topProducts.map((prod, i) => <li key={i}>{prod}</li>)}</ul>
//         </div>

//         <div className="dashboard-card low-stock">
//           <h3>Low Stock Items</h3>
//           <ul>{data.lowStockItems.map((item, i) => <li key={i}>{item}</li>)}</ul>
//         </div>

//         <div className="dashboard-card completed-orders">
//           <h3>Completed Orders</h3>

//           <p>Total Products: {data.totalProducts}</p>
//           <p>Returns: {data.returns}</p>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ManagerDashboard;

// src/pages/ManagerDashboard.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  PackageSearch,
  Warehouse,
  ShoppingCart,
  AlertCircle,
  Trophy,
} from 'lucide-react';
import '../Stylesheets/ManagerDashboard.css';

const ManagerDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/manager/dashboard-summary',
          {
            method: 'GET',
            credentials: 'include',
          }
        );

        if (!response.ok) throw new Error('Failed to fetch dashboard data');

        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Dashboard fetch failed:', error);
      }
    };

    fetchDashboardData();
  }, []);

  if (!data) return <p className="loading">Loading dashboard...</p>;

  const chartData = data.topProducts.map((name, i) => ({
    name,
    quantity: i + 1,
  }));

  return (
    <div className="manager-dashboard">
      <motion.h2
        className="dashboard-title"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Warehouse className="title-icon" />
        Store Overview
      </motion.h2>

      <div className="dashboard-stats">
        <StatCard
          label="Total Sales"
          value={`$${data.totalSales.toLocaleString()}`}
          icon={<ShoppingCart />}
        />
        <StatCard
          label="Inventory Value"
          value={`$${data.inventoryValue.toLocaleString()}`}
          icon={<PackageSearch />}
        />
        <StatCard
          label="Total Products"
          value={data.totalProducts}
          icon={<Warehouse />}
        />
      </div>

      <div className="dashboard-section">
        <h3>
          <Trophy className="section-icon" />
          Top Selling Products
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantity" fill="#4f46e5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="dashboard-section">
        <h3>
          <AlertCircle className="section-icon" />
          Low Stock Alerts
        </h3>
        <ul className="low-stock-list">
          {data.lowStockItems.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="low-stock-item"
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon }) => (
  <motion.div
    className="stat-card"
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4 }}
    whileHover={{ scale: 1.03 }}
  >
    <div className="stat-icon">{icon}</div>
    <h4>{label}</h4>
    <p>{value}</p>
  </motion.div>
);

export default ManagerDashboard;
