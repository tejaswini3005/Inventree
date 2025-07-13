// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import StaffSidePanel from '../Components/StaffSidePanel';
// import Header from '../Components/Header';
// import '../Stylesheets/StaffDashboardPage.css';
// import { Package, AlertTriangle, XCircle } from 'lucide-react';
// const StaffDashboardPage = () => {
//   const [tasks, setTasks] = useState([]);
//   const [approvedRequests, setApprovedRequests] = useState([]);
//   const [rejectedRequests, setRejectedRequests] = useState([]);
//   const [alerts, setAlerts] = useState([]);
//   const [inventoryStats, setInventoryStats] = useState({
//     totalItems: 0,
//     lowStock: 0,
//     outOfStock: 0
//   });
//   const [loading, setLoading] = useState(true);

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);

//       const [
//         summaryRes,
//         tasksRes,
//         approvedRes,
//         rejectedRes
//       ] = await Promise.all([
//         axios.get('http://localhost:5000/staff/dashboard/summary', { withCredentials: true }),
//         axios.get('http://localhost:5000/staff/dashboard/tasks', { withCredentials: true }),
//         axios.get('http://localhost:5000/staff/dashboard/approved-requests', { withCredentials: true }),
//         axios.get('http://localhost:5000/staff/dashboard/rejected-requests', { withCredentials: true })
//       ]);

//       const summaryData = summaryRes.data;

//       setInventoryStats({
//         totalItems: summaryData.totalItems || 0,
//         lowStock: summaryData.lowStock || 0,
//         outOfStock: summaryData.outOfStock || 0
//       });

//       setAlerts(summaryData.alerts || []);
//       setTasks(tasksRes.data || []);
//       setApprovedRequests(approvedRes.data || []);
//       setRejectedRequests(rejectedRes.data || []);
//     } catch (err) {
//       console.error("❌ Dashboard load failed:", err);
//       alert("Failed to load dashboard data.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   return (
//     <div className="admin-dashboard">
//       <StaffSidePanel active="Dashboard" />
//       <div className="main-section">
//         <Header staff={true} />
//         <div className="staff-dashboard fade-in">
//           <h2 className="dashboard-title">Welcome!</h2>
//           <p className="current-date">{new Date().toDateString()}</p>

//           {loading ? (
//             <p>Loading dashboard...</p>
//           ) : (
//             <>
//               <div className="dashboard-grid">

//                 <div className="dashboard-card tasks">
//                   <h3>Task List</h3>
//                   <ul>
//                     {tasks.length > 0 ? (
//                       tasks.map(task => (
//                         <li key={task.id} className={task.overdue ? 'overdue' : ''}>
//                           {task.task}
//                           <span className="priority">[{task.priority}]</span>
//                         </li>
//                       ))
//                     ) : (
//                       <li>No tasks assigned.</li>
//                     )}
//                   </ul>
//                 </div>

//                 <div className="dashboard-card approved">
//                   <h3>Approved Requests</h3>
//                   <ul>
//                     {approvedRequests.length > 0 ? (
//                       approvedRequests.map(req => (
//                         <li key={req._id}>
//                           {req.item} - <span className="status">{req.status}</span>
//                         </li>
//                       ))
//                     ) : (
//                       <li>No approved requests.</li>
//                     )}
//                   </ul>
//                 </div>

//                 <div className="dashboard-card rejected">
//                   <h3>Rejected Requests</h3>
//                   <ul>
//                     {rejectedRequests.length > 0 ? (
//                       rejectedRequests.map(req => (
//                         <li key={req._id}>
//                           {req.item} - <span className="status rejected">{req.status}</span>
//                         </li>
//                       ))
//                     ) : (
//                       <li>No rejected requests.</li>
//                     )}
//                   </ul>
//                 </div>

//                 <div className="dashboard-card alerts">
//                   <h3>Alerts</h3>
//                   <ul>
//                     {alerts.length > 0 ? (
//                       alerts.map((alert, i) => <li key={i}>{alert}</li>)
//                     ) : (
//                       <li>No alerts.</li>
//                     )}
//                   </ul>
//                 </div>

// <div className="dashboard-card inventory">
//   <h3>Inventory Overview</h3>
//   <ul>
//     <li>
//       <span className="icon-text"><Package size={16} /> Total Items</span>
//       <span className="status">{inventoryStats.totalItems}</span>
//     </li>
//     <li>
//       <span className="icon-text"><AlertTriangle size={16} color="#e69500" /> Low Stock</span>
//       <span className="status">{inventoryStats.lowStock}</span>
//     </li>
//     <li>
//       <span className="icon-text"><XCircle size={16} color="red" /> Out of Stock</span>
//       <span className="status rejected">{inventoryStats.outOfStock}</span>
//     </li>
//   </ul>
// </div>

//                 <div className="dashboard-card quick-access">
//                   <h3>Quick Access</h3>
//                   <ul>
//                     <li><a href="/staff/inventory">📦 View Inventory</a></li>
//                     <li><a href="/staff/requests">📝 Make a Request</a></li>
//                     <li><a href="/staff/tasks">📋 My Tasks</a></li>
//                   </ul>
//                 </div>
//               </div>


//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StaffDashboardPage;


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import StaffSidePanel from '../Components/StaffSidePanel';
import Header from '../Components/Header';
import '../Stylesheets/StaffDashboardPage.css';
import {
  PackageSearch,
  AlertTriangle,
  XCircle,
  ClipboardList,
  CheckCircle,
  Ban,
  Bolt,
  MousePointerClick,
  RefreshCcw
} from 'lucide-react';

const StaffDashboardPage = () => {
  const [tasks, setTasks] = useState([]);
  const [approvedRequests, setApprovedRequests] = useState([]);
  const [rejectedRequests, setRejectedRequests] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [inventoryStats, setInventoryStats] = useState({
    totalItems: 0,
    lowStock: 0,
    outOfStock: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [summaryRes, tasksRes, approvedRes, rejectedRes] = await Promise.all([
        axios.get('http://localhost:5000/staff/dashboard/summary', { withCredentials: true }),
        axios.get('http://localhost:5000/staff/dashboard/tasks', { withCredentials: true }),
        axios.get('http://localhost:5000/staff/dashboard/approved-requests', { withCredentials: true }),
        axios.get('http://localhost:5000/staff/dashboard/rejected-requests', { withCredentials: true })
      ]);

      const summaryData = summaryRes.data;

      setInventoryStats({
        totalItems: summaryData.totalItems || 0,
        lowStock: summaryData.lowStock || 0,
        outOfStock: summaryData.outOfStock || 0
      });

      setAlerts(summaryData.alerts || []);
      setTasks(tasksRes.data || []);
      setApprovedRequests(approvedRes.data || []);
      setRejectedRequests(rejectedRes.data || []);
    } catch (err) {
      console.error("❌ Dashboard load failed:", err);
      alert("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Dashboard" />
      <div className="main-section">
        <Header staff={true} />
        <div className="staff-dashboard fade-in">
          <h2 className="dashboard-title">Welcome!</h2>
          <p className="current-date">{new Date().toDateString()}</p>

          {loading ? (
            <p>Loading dashboard...</p>
          ) : (
            <>
              <div className="dashboard-grid">
                <div className="dashboard-card tasks">
                  <h3><ClipboardList size={18} /> Task List</h3>
                  <ul>
                    {tasks.length > 0 ? (
                      tasks.map(task => (
                        <li key={task.id} className={task.overdue ? 'overdue' : ''}>
                          <span className="icon-text">
                            <ClipboardList size={14} />
                            {task.task}
                          </span>
                          <span className="priority">[{task.priority}]</span>
                        </li>
                      ))
                    ) : (
                      <li>No tasks assigned.</li>
                    )}
                  </ul>
                </div>

                <div className="dashboard-card approved">
                  <h3><CheckCircle size={18} /> Approved Requests</h3>
                  <ul>
                    {approvedRequests.length > 0 ? (
                      approvedRequests.map(req => (
                        <li key={req._id}>
                          <span className="icon-text">
                            <CheckCircle size={14} color="#28a745" />
                            {req.item}
                          </span>
                          <span className="status green">{req.status}</span>
                        </li>
                      ))
                    ) : (
                      <li>No approved requests.</li>
                    )}
                  </ul>
                </div>

                <div className="dashboard-card rejected">
                  <h3><Ban size={18} /> Rejected Requests</h3>
                  <ul>
                    {rejectedRequests.length > 0 ? (
                      rejectedRequests.map(req => (
                        <li key={req._id}>
                          <span className="icon-text">
                            <XCircle size={14} color="red" />
                            {req.item}
                          </span>
                          <span className="status red">{req.status}</span>
                        </li>
                      ))
                    ) : (
                      <li>No rejected requests.</li>
                    )}
                  </ul>
                </div>

                <div className="dashboard-card alerts">
                  <h3><AlertTriangle size={18} color="#e69500" /> Alerts</h3>
                  <ul>
                    {alerts.length > 0 ? (
                      alerts.map((alert, i) => (
                        <li key={i}>
                          <span className="icon-text">
                            <AlertTriangle size={14} />
                            {alert}
                          </span>
                        </li>
                      ))
                    ) : (
                      <li>No alerts.</li>
                    )}
                  </ul>
                </div>

                <div className="dashboard-card inventory">
                  <h3><PackageSearch size={18} /> Inventory Overview</h3>
                  <ul>
                    <li>
                      <span className="icon-text"><PackageSearch size={14} /> Total Items</span>
                      <span className="status">{inventoryStats.totalItems}</span>
                    </li>
                    <li>
                      <span className="icon-text"><AlertTriangle size={14} color="#e69500" /> Low Stock</span>
                      <span className="status orange">{inventoryStats.lowStock}</span>
                    </li>
                    <li>
                      <span className="icon-text"><XCircle size={14} color="red" /> Out of Stock</span>
                      <span className="status red">{inventoryStats.outOfStock}</span>
                    </li>
                  </ul>
                </div>

                <div className="dashboard-card quick-access">
                  <h3><Bolt size={18} /> Quick Access</h3>
                  <ul>
                    <li><MousePointerClick size={14} /> <a href="/staff/inventory">View Inventory</a></li>
                    <li><MousePointerClick size={14} /> <a href="/staff/requests">Make a Request</a></li>
                    <li><MousePointerClick size={14} /> <a href="/staff/tasks">My Tasks</a></li>
                  </ul>
                </div>
              </div>

              <button className="refresh-btn" onClick={fetchDashboardData}>
                <RefreshCcw size={16} /> Refresh
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffDashboardPage;
