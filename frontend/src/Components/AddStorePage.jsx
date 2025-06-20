import React from 'react';
import Header from './Header';
import SidePanel from './SidePanel';
import '../Stylesheets/AdminDashboard.css';
import AddStoreForm from './AddStoreForm';

const AddStorePage = () => {
  return (
    <div className="admin-dashboard">
      <SidePanel active="Categories"/>
      <div className="main-section">
        <Header />
        <AddStoreForm/>
      </div>
    </div>
  );
};

export default AddStorePage;
