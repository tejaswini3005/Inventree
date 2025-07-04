// import React from "react";
// import SidePanel from "./SidePanel";
// import Header from "./Header";
// import "../Stylesheets/Logs.css";

// const Logs = () => {
//   const logs = [
//     {
//       timestamp: "2025-06-21 10:45",
//       user: "admin@xyz.com",
//       action: "Added new product",
//       status: "Success",
//     },
//     {
//       timestamp: "2025-06-21 10:15",
//       user: "manager@xyz.com",
//       action: "Updated stock",
//       status: "Pending",
//     },
//     {
//       timestamp: "2025-06-20 18:50",
//       user: "admin@xyz.com",
//       action: "Deleted order",
//       status: "Failed",
//     },
//   ];

//   const groupedLogs = {
//     Success: logs.filter((log) => log.status === "Success"),
//     Pending: logs.filter((log) => log.status === "Pending"),
//     Failed: logs.filter((log) => log.status === "Failed"),
//   };

//   return (
//     <div className="admin-dashboard">
//       <SidePanel active="Logs" />
//       <div className="main-section">
//         <Header />
//         <div className="dashboard-content">
//           <h2 className="section-title">System Activity Logs</h2>

//           <div className="cards-container-horizontal">
//             {["Success", "Pending", "Failed"].map((status) => (
//               <div key={status} className={`log-column ${status.toLowerCase()}`}>
//                 <h3>{status} Logs</h3>
//                 <div className="card-table-wrapper">
//                   <table className="logs-table">
//                     <thead>
//                       <tr>
//                         <th>Timestamp</th>
//                         <th>User</th>
//                         <th>Action</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {groupedLogs[status].map((log, index) => (
//                         <tr key={index}>
//                           <td>{log.timestamp}</td>
//                           <td>{log.user}</td>
//                           <td>{log.action}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Logs;

import React, { useEffect, useState } from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import axios from "axios";
import "../Stylesheets/Logs.css";

const Logs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/notification-logs/logs", {
        withCredentials: true
      });
      const fetchedLogs = res.data.logs || [];

      // Debug log actions
      console.log("Fetched logs:", fetchedLogs);
      fetchedLogs.forEach(log => console.log("Log Action:", log.action));

      setLogs(fetchedLogs);
    } catch (error) {
      console.error("Failed to fetch logs:", error);
    }
  };

  // Group logs by type
  const groupedLogs = {
    Success: logs.filter((log) =>
      [
        "ADD_PRODUCT",
        "UPDATE_PRODUCT",
        "DELETE_PRODUCT",
        "RESTOCK",
        "PLACE_ORDER",
        "LOGIN",
        "LOGOUT",
        "CREATE_USER",
        "UPDATE_PROFILE",
        "APPROVE_REQUEST",
        "DELETE_ORDER"
      ].includes(log.action?.toUpperCase())
    ),
    Failed: logs.filter((log) => log.action?.toUpperCase() === "ERROR"),
    Pending: logs.filter((log) => log.action?.toUpperCase() === "OTHER"),
  };

  console.log("Grouped Success logs:", groupedLogs.Success);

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
                        <th>Description</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupedLogs[status] && groupedLogs[status].length > 0 ? (
                        groupedLogs[status].map((log, index) => (
                          <tr key={index}>
                            <td>{new Date(log.timeStamp).toLocaleString()}</td>
                            <td>{log.description}</td>
                            <td>{log.action}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="3">No {status.toLowerCase()} logs found.</td>
                        </tr>
                      )}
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
