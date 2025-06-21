import React from 'react';
import '../Stylesheets/Staff.css';
import { useNavigate } from 'react-router-dom';

const staffList = [
  { id: 'SM001', name: 'Alice Johnson', phone: '+1 234 567 8901' },
  { id: 'SM002', name: 'Bob Smith', phone: '+1 987 654 3210' },
  { id: 'SM003', name: 'Carol Lee', phone: '+1 555 123 4567' },
];

const StaffComponent = () => {

  const navigate = useNavigate();

  const addnew = () => {
    navigate("/manager/addstaff");
  }

  return (
    <div className="staff-section">
      <div className="staff-header">
        <h2>Staff</h2>
        <button className="add-new-btn" onClick={addnew}>Add New</button>
      </div>
      <div className="staff-table-container">
        <table className="staff-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Staff ID</th>
              <th>Phone Number</th>
            </tr>
          </thead>
          <tbody>
            {staffList.map((staff) => (
              <tr key={staff.id}>
                <td>{staff.name}</td>
                <td>{staff.id}</td>
                <td>{staff.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffComponent;
