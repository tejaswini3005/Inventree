import React from 'react';
import Header from './Header';
import SidePanel from './SidePanel';
import DashboardContent from './DashboardContent';
import '../Stylesheets/AdminDashboard.css';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <SidePanel active="Dashboard"/>
      <div className="main-section">
        <Header />
        <DashboardContent />
      </div>
    </div>
  );
};

export default AdminDashboard;
