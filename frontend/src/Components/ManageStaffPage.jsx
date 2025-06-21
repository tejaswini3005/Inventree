import React from 'react';
import Header from './Header';
import '../Stylesheets/AdminDashboard.css';
import ManagerSidePanel from './ManagerSidePanel';
import StaffComponent from './StaffComponent';

const ManageStaffPage = () => {
  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Staff"/>
      <div className="main-section">
        <Header />
        <StaffComponent />
      </div>
    </div>
  );
};

export default ManageStaffPage; 