import React from 'react';
import Header from './Header';
import SidePanel from './SidePanel';
import '../Stylesheets/AdminDashboard.css';
import StoresPanel from './StoresPanel';

const StoresPage = () => {
  return (
    <div className="admin-dashboard">
      <SidePanel active="Stores" />
      <div className="main-section">
        <Header />
        <StoresPanel />
      </div>
    </div>
  );
};

export default StoresPage;
