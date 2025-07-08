import React, { useState } from 'react';
import axios from 'axios';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';
import '../Stylesheets/Changepw.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { KeyRound, Eye, EyeOff } from 'lucide-react';

const StaffChangePw = () => {
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showOldPw, setShowOldPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  const validatePassword = (password) => password.length >= 6;

  const handleSubmit = async (e) => {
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
      const res = await axios.post(
        'http://localhost:5000/staff/change-password',
        {
          oldpassword: oldPw,
          newpassword: newPw,
        },
        {
          withCredentials: true, // sends the stafftoken cookie
        }
      );

      toast.success(res.data.message || 'Password changed successfully!');
      setOldPw('');
      setNewPw('');
      setConfirmPw('');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Something went wrong';
      toast.error(msg);
    }
  };

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Change Password" />
      <div className="main-section">
        <Header />
        <div className="changepw-wrapper">
          <div className="changepw-page fade-in">
            <h2 className="changepw-title">
              <KeyRound size={24} style={{ marginRight: '8px' }} />
              Change Password
            </h2>
            <form className="changepw-form" onSubmit={handleSubmit}>
              <label>Old Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showOldPw ? 'text' : 'password'}
                  value={oldPw}
                  onChange={(e) => setOldPw(e.target.value)}
                  required
                />
                {showOldPw ? (
                  <EyeOff className="eye-icon" size={18} onClick={() => setShowOldPw(false)} />
                ) : (
                  <Eye className="eye-icon" size={18} onClick={() => setShowOldPw(true)} />
                )}
              </div>

              <label>New Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showNewPw ? 'text' : 'password'}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  required
                />
                {showNewPw ? (
                  <EyeOff className="eye-icon" size={18} onClick={() => setShowNewPw(false)} />
                ) : (
                  <Eye className="eye-icon" size={18} onClick={() => setShowNewPw(true)} />
                )}
              </div>

              <label>Confirm New Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showConfirmPw ? 'text' : 'password'}
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  required
                />
                {showConfirmPw ? (
                  <EyeOff className="eye-icon" size={18} onClick={() => setShowConfirmPw(false)} />
                ) : (
                  <Eye className="eye-icon" size={18} onClick={() => setShowConfirmPw(true)} />
                )}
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

export default StaffChangePw;
