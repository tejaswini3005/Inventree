import React from 'react';
import Header from './Header';
import '../Stylesheets/AdminDashboard.css';
import ManagerSidePanel from './ManagerSidePanel';

import StoreOrder from './StoreOrder';

const StoreOrdersPage = () => {
  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Orders" />
      <div className="main-section">
        <Header />
        <StoreOrder />
      </div>
    </div>
  );
};

export default StoreOrdersPage;
