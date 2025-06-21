import React from 'react';
import Header from './Header';
import '../Stylesheets/AdminDashboard.css';
import ManagerSidePanel from './ManagerSidePanel';
import PlaceOrder from './PlaceOrder';

const PlaceOrdersPage = () => {
  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Orders" />
      <div className="main-section">
        <Header />
        <PlaceOrder />
      </div>
    </div>
  );
};

export default PlaceOrdersPage;
