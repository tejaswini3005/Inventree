// RoleSelection.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Stylesheets/RoleSelection.css';
import { UserCog, UserCheck, UserPlus } from 'lucide-react';

const RoleSelection = () => {
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  const handleContinue = () => {
    if (role === 'admin') navigate('/admin/login');
    else if (role === 'storemanager') navigate('/manager/login');
    else if (role === 'staff') navigate('/staff/login');
  };

  return (
    <div className="role-selection-page">
      <div className="role-box">
        <h1>Select Your Role</h1>
        <select
          className="dropdown-role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">-- Choose Role --</option>
          <option value="admin">Admin</option>
          <option value="storemanager">Store Manager</option>
          <option value="staff">Staff</option>
        </select>

        <button
          className="continue-btn"
          onClick={handleContinue}
          disabled={!role}
        >
          Continue
        </button>

        <div className="icons-preview">
          {role === 'admin' && <UserCog size={38} color="#6c63ff" />} 
          {role === 'storemanager' && <UserCheck size={38} color="#6c63ff" />} 
          {role === 'staff' && <UserPlus size={38} color="#6c63ff" />} 
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
