import React, { useState } from 'react';
import Header from './Header';
import ManagerSidePanel from './ManagerSidePanel';
import '../Stylesheets/Changepw.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { KeyRound, Eye, EyeOff } from 'lucide-react';

const ManagerChangePw = () => {
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validatePassword = (password) => password.length >= 6;

  const handleChangePassword = async (e) => {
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

    try {
      const response = await fetch('http://localhost:5000/storemanager/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include', 
        body: JSON.stringify({
          oldpassword: oldPw,
          newpassword: newPw
        })
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || 'Failed to change password');
        return;
      }

      toast.success(data.message || 'Password changed successfully!');
      setOldPw('');
      setNewPw('');
      setConfirmPw('');
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong');
    }
  };

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Change Password" />
      <div className="main-section">
        <Header />
        <div className="changepw-wrapper fade-in">
          <div className="changepw-page">
            <h2 className="changepw-title">
              <KeyRound size={24} style={{ marginRight: '8px' }} />
              Change Password
            </h2>
            <form className="changepw-form" onSubmit={handleChangePassword}>
              {/* Old Password */}
              <label>Old Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showOld ? 'text' : 'password'}
                  value={oldPw}
                  onChange={(e) => setOldPw(e.target.value)}
                  required
                />
                <span onClick={() => setShowOld(!showOld)} className="eye-icon">
                  {showOld ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>


              {/* New Password */}
              <label>New Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showNew ? 'text' : 'password'}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  required
                />
                <span onClick={() => setShowNew(!showNew)} className="eye-icon">
                  {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              {/* Confirm New Password */}
              <label>Confirm New Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  required
                />
                <span onClick={() => setShowConfirm(!showConfirm)} className="eye-icon">
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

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
