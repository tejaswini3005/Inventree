import React from 'react';
import Header from './Header';
import '../Stylesheets/AdminDashboard.css';
import ManagerSidePanel from './ManagerSidePanel';
import ManagerDashboard from './ManagerDashboard';

const StoreManagerPage = () => {
  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Dashboard"/>
      <div className="main-section">
        <Header />
        <ManagerDashboard />
      </div>
    </div>
  );
};

export default StoreManagerPage;