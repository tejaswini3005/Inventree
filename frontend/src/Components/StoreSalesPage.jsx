import React from 'react';
import Header from './Header';
import '../Stylesheets/AdminDashboard.css';
import ManagerSidePanel from './ManagerSidePanel';
import StoreReport from './StoreReport';

const StoreSalesPage = () => {
  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Sales" />
      <div className="main-section">
        <Header />
        <StoreReport />
      </div>
    </div>
  );
};

export default StoreSalesPage;
