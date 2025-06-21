import React from 'react';
import Header from './Header';
import SidePanel from './SidePanel';
import AdminCategoriesPanel from './AdminCategoriesPanel';
import '../Stylesheets/AdminDashboard.css';

const AdminCategories = () => {
  return (
    <div className="admin-dashboard">
      <SidePanel active="Categories" />
      <div className="main-section">
        <Header />
        <div className="panel-content">
          <AdminCategoriesPanel />
        </div>
      </div>
    </div>
  );
};

export default AdminCategories;
