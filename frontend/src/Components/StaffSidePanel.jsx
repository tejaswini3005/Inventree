// StaffSidePanel.jsx
import React, { useState } from 'react';
import '../Stylesheets/StaffSidePanel.css';
import logo from '../assets/logo.png';
import {
  LayoutDashboard,
  ClipboardList,
  Package,
  Boxes,
  LogOut,
  Menu,
  Eye,
  KeyRound
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const StaffSidePanel = ({ active }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const handleNavClick = () => {
    if (window.innerWidth < 768) setIsOpen(false);
  };

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/staff/logout", {
        method: 'GET',
        credentials: 'include'
      });

      if (response.ok) {
        navigate("/")
      }
      else {
        alert("logout failed");
      }
    }
    catch (error) {
      console.error("Logout error:", error);
      alert("Network error. Try again.");
    }
  }

  return (
    <>
      <button className="hamburger" onClick={toggleSidebar}>
        <Menu size={28} />
      </button>

      {isOpen && <div className="backdrop" onClick={handleNavClick}></div>}

      <aside className={`sidepanel ${isOpen ? 'open' : ''}`}>
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>
        <ul className="nav-links">
          <li className={active === 'Dashboard' ? 'active-link' : ''}>
            <LayoutDashboard />
            <span className="link-text">
              <Link to="/staff/dashboard" className="link-text" onClick={handleNavClick}>Dashboard</Link>
            </span>
          </li>
          <li className={active === 'Assigned Tasks' ? 'active-link' : ''}>
            <ClipboardList />
            <span className="link-text">
              <Link to="/staff/tasks" className="link-text" onClick={handleNavClick}>Assigned Tasks</Link>
            </span>
          </li>
          <li className={active === 'Requests' ? 'active-link' : ''}>
            <Package />
            <span className="link-text">
              <Link to="/staff/requests" className="link-text" onClick={handleNavClick}>Requests</Link>
            </span>
          </li>
          <li className={active === 'Inventory' ? 'active-link' : ''}>
            <Boxes />
            <span className="link-text">
              <Link to="/staff/inventory" className="link-text" onClick={handleNavClick}>Inventory</Link>
            </span>
          </li>
          <li className={active === 'Product View' ? 'active-link' : ''}>
            <Eye />
            <span className="link-text">
              <Link to="/staff/product-view" className="link-text" onClick={handleNavClick}>Product View</Link>
            </span>
          </li>
            <li className={active === 'Change Password' ? 'active-link' : ''}>
            <KeyRound />
            <span className="link-text">
              <Link to="/staff/changepw" className="link-text">Change Password</Link>
            </span>
          </li>
          <li>
            <LogOut />
            <span className="link-text" onClick={handleLogout}>Logout</span>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default StaffSidePanel;