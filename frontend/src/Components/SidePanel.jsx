import React, { useState } from 'react';
import '../Stylesheets/SidePanel.css';
import logo from "../assets/logo.png";
import {
  LayoutDashboard,
  ListOrdered,
  Store,
  BarChart3,
  Package,
  RotateCcw,
  RefreshCw,
  LogOut,
  Menu,
  KeyRound,
} from 'lucide-react';

import { Link , useNavigate} from 'react-router-dom';
const SidePanel = ({ active }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const navigate = useNavigate();
  const handleNavClick = () => {
    setTimeout(() => setIsOpen(false), 100); // auto-close menu on click
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/admin/logout", {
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
        <ul className="nav-links" onClick={handleNavClick}>
          <li className={active === 'Dashboard' ? 'active-link' : ''}>
            <LayoutDashboard />
            <span className="link-text">
              <Link to="/admin/dashboard" className="link-text">Dashboard</Link>
            </span>
          </li>
          <li className={active === 'Categories' ? 'active-link' : ''}>
            <ListOrdered />
            <span className="link-text">
              <Link to="/admin/categories" className="link-text">Categories</Link>
            </span>
          </li>
          <li className={active === 'Stores' ? 'active-link' : ''}>
            <Store />
            <span className="link-text">
              <Link to="/admin/stores" className="link-text">Stores</Link>
            </span>
          </li>
          <li className={active === 'Sales' ? 'active-link' : ''}>
            <BarChart3 />
            <span className="link-text">
              <Link to="/admin/sales" className="link-text">Sales Report</Link>
            </span>
          </li>
          <li className={active === 'Orders' ? 'active-link' : ''}>
            <Package />
            <span className="link-text">
              <Link to="/admin/orders" className="link-text">Orders</Link>
            </span>
          </li>
          <li className={active === 'Returns' ? 'active-link' : ''}>
            <RotateCcw />
            <span className="link-text">
              <Link to="/admin/returns" className="link-text">Returns</Link>
            </span>
          </li>
          {/* <li className={active === 'Restocks' ? 'active-link' : ''}>
            <RefreshCw />
            <span className="link-text">
              <Link to="/admin/restock" className="link-text">Restocks</Link>
            </span>
          </li> */}
            <li className={active === 'Change Password' ? 'active-link' : ''}>
            <KeyRound />
            <span className="link-text">
              <Link to="/admin/changepw" className="link-text">Change Password</Link>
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

export default SidePanel;
