import React, { useState } from 'react';
import SidePanel from './SidePanel';
import Header from './Header';
import '../Stylesheets/Changepw.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { KeyRound, Eye, EyeOff } from 'lucide-react';

const ChangePw = () => {
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validateForm = () => {
    if (!oldPw || !newPw || !confirmPw) {
      toast.error('All fields are required');
      return false;
    }
    if (newPw.length < 6) {
      toast.error('New password must be at least 6 characters');
      return false;
    }
    if (newPw !== confirmPw) {
      toast.error("New passwords don't match");
      return false;
    }
    if (oldPw === newPw) {
      toast.error('New password must be different from old password');
      return false;
    }
    return true;
  };

  const changePasswordAPI = async () => {
    try {
      const response = await fetch('http://localhost:5000/admin/changepassword', {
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

      const result = await response.json();

      if (response.status === 201) {
        toast.success(result.message || 'Password changed successfully!');
      } else {
        toast.error(result.message || 'Failed to change password');
      }

      setOldPw('');
      setNewPw('');
      setConfirmPw('');
    } catch (error) {
      console.error('Change password error:', error);
      toast.error('Something went wrong. Please try again.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      changePasswordAPI();
    }
  };

  return (
    <div className="admin-dashboard">
      <SidePanel active="Change Password" />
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
                  type={showOld ? 'text' : 'password'}
                  value={oldPw}
                  onChange={(e) => setOldPw(e.target.value)}
                  required
                />
                <span
                  className="eye-icon"
                  onClick={() => setShowOld((prev) => !prev)}
                >
                  {showOld ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              <label>New Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showNew ? 'text' : 'password'}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  required
                />
                <span
                  className="eye-icon"
                  onClick={() => setShowNew((prev) => !prev)}
                >
                  {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              <label>Confirm New Password</label>
              <div className="pw-input-wrapper">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  required
                />
                <span
                  className="eye-icon"
                  onClick={() => setShowConfirm((prev) => !prev)}
                >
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

export default ChangePw;
