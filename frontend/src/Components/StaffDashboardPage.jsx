import React from 'react';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';
import '../Stylesheets/StaffDashboardPage.css';

const tasks = [
  { id: 1, task: 'Update inventory list', due: '2025-06-21', priority: 'High', overdue: true },
  { id: 2, task: 'Clean workstation', due: '2025-06-22', priority: 'Low', overdue: false },
];

const approvedRequests = [
  { id: 'RQ101', item: 'Mouse', status: 'Approved' },
  { id: 'RQ102', item: 'Keyboard', status: 'Approved' },
];

const alerts = [
  'Inventory update due today.',
  'Submit weekly report before Friday.',
];

const inventoryStats = {
  totalItems: 154,
  lowStock: 12,
  outOfStock: 5,
};

const StaffDashboardPage = () => {
  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Dashboard" />
      <div className="main-section">
        <Header staff={true}/>
        <div className="staff-dashboard fade-in">
          <h2 className="dashboard-title">Welcome!</h2>
          <p className="current-date">{new Date().toDateString()}</p>

          <div className="dashboard-grid">
            <div className="dashboard-card tasks">
              <h3>Task List</h3>
              <ul>
                {tasks.map(task => (
                  <li key={task.id} className={task.overdue ? 'overdue' : ''}>
                    {task.task}
                    <span className="priority">[{task.priority}]</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dashboard-card approved">
              <h3>Approved Requests</h3>
              <ul>
                {approvedRequests.map(req => (
                  <li key={req.id}>
                    {req.item} - <span className="status">{req.status}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dashboard-card alerts">
              <h3>Alerts</h3>
              <ul>
                {alerts.map((alert, i) => (
                  <li key={i}>{alert}</li>
                ))}
              </ul>
            </div>

            <div className="dashboard-card inventory">
              <h3>Inventory Overview</h3>
              <p><strong>Total Items:</strong> {inventoryStats.totalItems}</p>
              <p><strong>Low Stock:</strong> {inventoryStats.lowStock}</p>
              <p><strong>Out of Stock:</strong> {inventoryStats.outOfStock}</p>
            </div>

            <div className="dashboard-card quick-access">
              <h3>Quick Access</h3>
              <ul>
                <li><a href="/staff/inventory">📦 View Inventory</a></li>
                <li><a href="/staff/requests">📝 Make a Request</a></li>
                <li><a href="/staff/tasks">📋 My Tasks</a></li>
              </ul>
            </div>
          </div>

          <button className="refresh-btn" onClick={() => window.location.reload()}>
            ⟳ Refresh
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboardPage;
