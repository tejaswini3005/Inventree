import React from 'react';
import Header from './Header';
import '../Stylesheets/AdminDashboard.css';
import ManagerSidePanel from './ManagerSidePanel';
import AddStaff from './AddStaff';

const AddStaffPage = () => {
  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Staff"/>
      <div className="main-section">
        <Header />
        <AddStaff />
      </div>
    </div>
  );
};

export default AddStaffPage;  