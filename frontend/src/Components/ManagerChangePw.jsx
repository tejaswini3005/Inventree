import React, { useState } from 'react';
//import ManagerSidePanel from './ManagerSidePanel';
import Header from './Header';
import '../Stylesheets/Changepw.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { KeyRound } from 'lucide-react';
import ManagerSidePanel from './ManagerSidePanel';

const ManagerChangePw = () => {
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');

  const validatePassword = (password) => {
    return password.length >= 6; // add more conditions if needed
  };

  const handleChangePassword = (e) => {
    e.preventDefault();

    if (!validatePassword(newPw)) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    if (newPw !== confirmPw) {
      toast.error("New passwords don't match");
      return;
    }

    if (oldPw === newPw) {
      toast.error("New password must be different from old password");
      return;
    }

    // Simulate password change success
    toast.success('Password changed successfully!');
    setOldPw('');
    setNewPw('');
    setConfirmPw('');
  };

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Change Password" />
      <div className="main-section">
        <Header />
        <div className="changepw-wrapper">
          <div className="changepw-page fade-in">
            <h2 className="changepw-title">
              <KeyRound size={24} style={{ marginRight: '8px' }} />
              Change Password
            </h2>
            <form className="changepw-form" onSubmit={handleChangePassword}>
              <label>Old Password</label>
              <input
                type="password"
                value={oldPw}
                onChange={(e) => setOldPw(e.target.value)}
                required
              />

              <label>New Password</label>
              <input
                type="password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                required
              />

              <label>Confirm New Password</label>
              <input
                type="password"
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                required
              />

              <button type="submit" className="changepw-btn">
                Update Password
              </button>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default ManagerChangePw;
