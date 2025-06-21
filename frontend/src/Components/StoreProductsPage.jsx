import React from 'react';
import Header from './Header';
import '../Stylesheets/AdminDashboard.css';
import ManagerSidePanel from './ManagerSidePanel';
import ManageProducts from './ManageProducts';

const StoreProductsPage = () => {
  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Products" />
      <div className="main-section">
        <Header />
        <ManageProducts />
      </div>
    </div>
  );
};

export default StoreProductsPage;
