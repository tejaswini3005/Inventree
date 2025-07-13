// import React, { useEffect, useState } from 'react';
// import '../Stylesheets/DashboardContent.css';
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
// } from 'recharts';
// import {
//   PackageCheck, ShoppingCart, Users2, Store, TrendingUp, ActivitySquare, LayoutDashboard
// } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const DashboardContent = () => {
//   const [stats, setStats] = useState({
//     totalProducts: 0,
//     totalOrders: 0,
//     totalStaff: 0,
//     totalStores: 0,
//     recentOrders: [],
//     monthlyOrders: [],
//     categoryDistribution: [],
//   });
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchDashboardStats = async () => {
//       try {
//         const res = await fetch('http://localhost:5000/admin/dashboard-stats', {
//           method: 'GET',
//           credentials: 'include',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         });
//         if (res.status === 401) {
//           alert("Login first");
//           navigate("/");
//         }
//         if (!res.ok) throw new Error('Failed to fetch stats');
//         const data = await res.json();
//         setStats(data);
//       } catch (error) {
//         console.error('Error fetching stats:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardStats();
//   }, []);

//   const pieColors = ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b'];


//   return (
//     <main className="dashboard-content">

//       <section className="summary-cards">
//         <div className="card">
//           <p className="card-title">Total Products</p>
//           <p className="card-value">{stats.totalProducts}</p>
//         </div>
//         <div className="card">
//           <p className="card-title">Total Orders</p>
//           <p className="card-value">{stats.totalOrders}</p>
//         </div>
//         <div className="card">
//           <p className="card-title">Total Staffs</p>
//           <p className="card-value">{stats.totalStaff}</p>
//         </div>
//         <div className="card">
//           <p className="card-title">Total Stores</p>
//           <p className="card-value">{stats.totalStores}</p>
//         </div>
//       </section>

//       <section className="charts-section">

//         <div className="money-flow">
//           <h3 className="section-title">Category Distribution</h3>
//           {stats.categoryDistribution.length === 0 ? (
//             <p className="placeholder-text">No category data available</p>
//           ) : (
//             <ResponsiveContainer width="100%" height={280}>
//               <PieChart>
//                 <Pie
//                   data={stats.categoryDistribution}
//                   dataKey="count"
//                   nameKey="category"
//                   cx="50%"
//                   cy="50%"
//                   outerRadius={90}
//                   label
//                 >
//                   {stats.categoryDistribution.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
//                   ))}
//                 </Pie>
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           )}
//         </div>

//         <div className="budget-summary">
//           <h3 className="section-title">Monthly Orders</h3>
//           {stats.monthlyOrders.length === 0 ? (
//             <p className="placeholder-text">No order data available</p>
//           ) : (
//             <ResponsiveContainer width="100%" height={280}>
//               <BarChart data={stats.monthlyOrders}>
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="orders" fill="#4e73df" radius={[4, 4, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           )}
//         </div>
//       </section>


//       <section className="lower-section">
//         <div className="recent-transactions">
//           <h3 className="section-title">Recent Transactions</h3>
//           {loading ? (
//             <p className="loading-text">Loading recent orders...</p>
//           ) : stats.recentOrders.length === 0 ? (
//             <p className="no-data-text">No recent transactions found.</p>
//           ) : (
//             <div className="table-wrapper">
//               <table className="recent-transactions-table">
//                 <thead>
//                   <tr>
//                     <th>Order ID</th>
//                     <th>Model Names</th>
//                     <th>Status</th>
//                     <th>Total</th>
//                     <th>Created At</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {stats.recentOrders.map(order => (
//                     <tr key={order.id}>
//                       <td>{order.id.slice(-6).toUpperCase()}</td>
//                       <td>
//                         {order.products.map((p, i) => (
//                           <div key={i}>{p.modelName}</div>
//                         ))}
//                       </td>
//                       <td>
//                         <span className={`status-badge ${order.status.toLowerCase()}`}>
//                           {order.status}
//                         </span>
//                       </td>
//                       <td>₹ {order.cost}</td>
//                       <td>{new Date(order.date).toLocaleDateString()}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </section>
//     </main>
//   );
// };

// export default DashboardContent;


import React, { useEffect, useState } from 'react';
import '../Stylesheets/DashboardContent.css';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PackageCheck, ShoppingCart, Users2, Store, TrendingUp, ActivitySquare, LayoutDashboard
} from 'lucide-react';

const DashboardContent = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalStaff: 0,
    totalStores: 0,
    recentOrders: [],
    monthlyOrders: [],
    categoryDistribution: [],
    lowStockProducts: [],
  });

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const res = await fetch('http://localhost:5000/admin/dashboard-stats', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (res.status === 401) {
          alert("Login first");
          navigate("/");
        }
        if (!res.ok) throw new Error('Failed to fetch stats');
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const pieColors = ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b'];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <main className="dashboard-content">
      <motion.h2
        className="dashboard-heading"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.4 }}
      >
        <LayoutDashboard size={26} style={{ marginRight: "8px" }} />
        Admin Dashboard Overview
      </motion.h2>

      {/* Summary Cards */}
      <section className="summary-cards">
        {[
          { icon: <PackageCheck />, label: 'Total Products', value: stats.totalProducts },
          { icon: <ShoppingCart />, label: 'Total Orders', value: stats.totalOrders },
          { icon: <Users2 />, label: 'Total Staffs', value: stats.totalStaff },
          { icon: <Store />, label: 'Total Stores', value: stats.totalStores }
        ].map((card, i) => (
          <motion.div
            className="card"
            key={i}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: i * 0.15 }}
          >
            <div className="card-icon">{card.icon}</div>
            <p className="card-title">{card.label}</p>
            <p className="card-value">{card.value}</p>
          </motion.div>
        ))}
      </section>

      {/* Charts */}
      <section className="charts-section">
        <motion.div
          className="money-flow"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.3 }}
        >
          <h3 className="section-title"><TrendingUp /> Category Distribution</h3>
          {stats.categoryDistribution.length === 0 ? (
            <p className="placeholder-text">No category data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={stats.categoryDistribution}
                  dataKey="count"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {stats.categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        <motion.div
          className="budget-summary"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.45 }}
        >
          <h3 className="section-title"><ActivitySquare /> Monthly Orders</h3>
          {stats.monthlyOrders.length === 0 ? (
            <p className="placeholder-text">No order data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={stats.monthlyOrders}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#4e73df" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </section>

      {/* Recent Transactions */}
      <motion.section
        className="lower-section"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.6 }}
      >
        <div className="recent-transactions">
          <h3 className="section-title"><ShoppingCart /> Recent Transactions</h3>
          {loading ? (
            <p className="loading-text">Loading recent orders...</p>
          ) : stats.recentOrders.length === 0 ? (
            <p className="no-data-text">No recent transactions found.</p>
          ) : (
            <div className="table-wrapper">
              <table className="recent-transactions-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Model Names</th>
                    <th>Status</th>
                    <th>Total</th>
                    <th>Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map(order => (
                    <tr key={order.id}>
                      <td>{order.id.slice(-6).toUpperCase()}</td>
                      <td>
                        {order.products.map((p, i) => (
                          <div key={i}>{p.modelName}</div>
                        ))}
                      </td>
                      <td>
                        <span className={`status-badge ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>₹ {order.cost}</td>
                      <td>{new Date(order.date).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </motion.section>

      <motion.section
        className="low-stock-section"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.75 }}
      >
        <div className="low-stock-products">
          <h3 className="section-title"><PackageCheck /> Low Stock Alerts</h3>

          {loading ? (
            <p className="loading-text">Checking inventory...</p>
          ) : stats.lowStockProducts.length === 0 ? (
            <p className="no-data-text"> No low stock alert detected.</p>
          ) : (
            <div className="table-wrapper">
              <table className="recent-transactions-table">
                <thead>
                  <tr>
                    <th>Model Name</th>
                    <th>Category</th>
                    <th>Available Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.lowStockProducts.map((item, index) => (
                    <tr key={index}>
                      <td>{item.modelName}</td>
                      <td>{item.category}</td>
                      <td>
                        <span className={item.quantity < 3 ? 'danger-text' : 'warning-text'}>
                          {item.quantity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </motion.section>

    </main>
  );
};

export default DashboardContent;
