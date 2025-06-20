import React from 'react';
import Header from './Header';
import SidePanel from './SidePanel';
import '../Stylesheets/AdminDashboard.css';
import AddProductForm from './AddProductForm';

const AddProductPage = () => {
  return (
    <div className="admin-dashboard">
      <SidePanel active="Categories"/>
      <div className="main-section">
        <Header />
        <AddProductForm/>
      </div>
    </div>
  );
};

export default AddProductPage;
