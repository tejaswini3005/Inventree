import React from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import "../Stylesheets/Notifications.css";

const Notifications = () => {
  const notifications = [
    { id: 1, message: "New order received from Client A.", time: "5 minutes ago" },
    { id: 2, message: "Stock alert: Product B is running low.", time: "30 minutes ago" },
    { id: 3, message: "Order #SO-23421 has been delivered.", time: "2 hours ago" },
  ];

  return (
    <div className="admin-dashboard">
      <SidePanel active="Notifications" />
      <div className="main-section">
        <Header />
        <div className="dashboard-content">
          <h2 className="section-title">Notifications</h2>
          <div className="notifications-list">
            {notifications.map((note) => (
              <div key={note.id} className="notification-card">
                <div className="message">{note.message}</div>
                <div className="time">{note.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
