import React from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import "../Stylesheets/Logs.css";

const Logs = () => {
  const logs = [
    {
      timestamp: "2025-06-21 10:45",
      user: "admin@xyz.com",
      action: "Added new product",
      status: "Success",
    },
    {
      timestamp: "2025-06-21 10:15",
      user: "manager@xyz.com",
      action: "Updated stock",
      status: "Pending",
    },
    {
      timestamp: "2025-06-20 18:50",
      user: "admin@xyz.com",
      action: "Deleted order",
      status: "Failed",
    },
  ];

  const groupedLogs = {
    Success: logs.filter((log) => log.status === "Success"),
    Pending: logs.filter((log) => log.status === "Pending"),
    Failed: logs.filter((log) => log.status === "Failed"),
  };

  return (
    <div className="admin-dashboard">
      <SidePanel active="Logs" />
      <div className="main-section">
        <Header />
        <div className="dashboard-content">
          <h2 className="section-title">System Activity Logs</h2>

          <div className="cards-container-horizontal">
            {["Success", "Pending", "Failed"].map((status) => (
              <div key={status} className={`log-column ${status.toLowerCase()}`}>
                <h3>{status} Logs</h3>
                <div className="card-table-wrapper">
                  <table className="logs-table">
                    <thead>
                      <tr>
                        <th>Timestamp</th>
                        <th>User</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupedLogs[status].map((log, index) => (
                        <tr key={index}>
                          <td>{log.timestamp}</td>
                          <td>{log.user}</td>
                          <td>{log.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logs;
