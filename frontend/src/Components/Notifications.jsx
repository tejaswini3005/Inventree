import React, { useEffect, useState } from "react";
import SidePanel from "./SidePanel";
import Header from "./Header";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Stylesheets/Notifications.css";
import ManagerSidePanel from "./ManagerSidePanel";
import StaffSidePanel from "./StaffSidePanel";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [user , Setuser] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/notification-logs/notification", {
        withCredentials: true
      });

      if(res.status === 401) {
        alert("You need to login first");
        navigate("/");
      }

      if(res.status === 200) {
        setNotifications(res.data.notifications);
        Setuser(res.data.user);
      }
      
    } catch (err) {
      console.error("Error fetching notifications", err);
    }
  };

  return (
    <div className="admin-dashboard">
      { user === "admin" && <SidePanel active="Notifications" />}
      {user === "manager" && <ManagerSidePanel active="Notifications"/>}
      {user === "staff" && <StaffSidePanel/>}
      <div className="main-section">
        <Header/>
        <div className="dashboard-content">
          <h2 className="section-title">Notifications</h2>
          {notifications.length === 0 ? (
            <p className="no-notifications">No Recent Notifications</p>
          ) : (
            <div className="notifications-panel">
              {notifications.map((note) => (
                <div key={note._id} className={`notification-box ${note.targetUsers.toLowerCase()}`}>
                  <div className="notification-header">
                    <span className="notification-type">{note.type}</span>
                    <span className="notification-date">
                      {new Date(note.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="notification-message">{note.message}</p>
                  <span className="expires">
                    Expires: {new Date(note.expiresAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
