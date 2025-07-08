import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Stylesheets/Staff.css';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Trash2, CheckCircle2, Users, AlertCircle, ClipboardList } from 'lucide-react';

const StaffComponent = () => {
  const [staffList, setStaffList] = useState([]);
  const [pendingList, setPendingList] = useState([]);
  const [selectedPending, setSelectedPending] = useState(null);

  const navigate = useNavigate();

  const addnew = () => {
    navigate("/manager/addstaff");
  };

  const fetchStaff = async () => {
    try {
      const res = await axios.get("http://localhost:5000/storemanager/getstaffdetails", {
        withCredentials: true
      });

      const allStaff = res.data.staff;
      const verified = allStaff.filter(s => s.verified);
      const pending = allStaff.filter(s => !s.verified);

      setStaffList(verified);
      setPendingList(pending);
    } catch (err) {
      console.error("Error fetching staff:", err);
      alert("Could not fetch staff details.");
    }
  };

  const handleAccept = async () => {
    try {
      await axios.post("http://localhost:5000/storemanager/approvestaff", {
        staffId: selectedPending
      }, { withCredentials: true });

      alert("Staff approved!");
      setSelectedPending(null);
      fetchStaff();
    } catch (err) {
      console.error("Error approving staff:", err);
      alert("Could not approve staff.");
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/storemanager/deletestaff/${selectedPending}`, {
        withCredentials: true
      });

      alert("Staff deleted.");
      setSelectedPending(null);
      fetchStaff();
    } catch (err) {
      console.error("Error deleting staff:", err);
      alert("Could not delete staff.");
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const selectedStaff = pendingList.find(p => p._id === selectedPending);

  return (
    <div className="staff-section">
      <div className="staff-header">
        <h2><Users size={22} /> Staff</h2>
        <button className="add-new-btn" onClick={addnew}>
          <UserPlus size={16} style={{ marginRight: "8px" }} /> Add New Staff
        </button>
      </div>

      <div className="dropdown-section">
        <label htmlFor="pending-select"><AlertCircle size={16} /> Pending Requests:</label>
        <select
          id="pending-select"
          onChange={(e) => setSelectedPending(e.target.value)}
        >
          <option value="">-- Select Pending Staff --</option>
          {pendingList.map(staff => (
            <option key={staff._id} value={staff._id}>
              {staff.name} ({staff.username})
            </option>
          ))}
        </select>
      </div>

      {selectedStaff && (
        <div className="pending-card">
          <h3>{selectedStaff.name}</h3>
          <p><strong>Email:</strong> {selectedStaff.email}</p>
          <p><strong>Phone:</strong> {selectedStaff.PhoneNo}</p>
          <p><strong>Username:</strong> {selectedStaff.username}</p>
          <div className="card-buttons">
            <button className="accept-btn" onClick={handleAccept}>
              <CheckCircle2 size={14} style={{ marginRight: '6px' }} /> Accept
            </button>
            <button className="delete-btn" onClick={handleDelete}>
              <Trash2 size={14} style={{ marginRight: '6px' }} /> Delete
            </button>
          </div>
        </div>
      )}

      <div className="verified-staff-cards">
        {staffList.map((staff) => (
          <div key={staff._id} className="staff-card">
            <h3>{staff.name}</h3>
            <p><strong>Email:</strong> {staff.email}</p>
            <p><strong>Phone:</strong> {staff.PhoneNo}</p>
            <p><strong>Username:</strong> {staff.username}</p>
            <p><strong>Tasks:</strong></p>
            {staff.tasks.length > 0 ? (
              <ul>
                {staff.tasks.map((task, idx) => (
                  <li key={idx}>
                    <strong>{task.description}</strong><br />
                    Assigned: {new Date(task.assignedAt).toLocaleDateString()}<br />
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No tasks assigned.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffComponent;
