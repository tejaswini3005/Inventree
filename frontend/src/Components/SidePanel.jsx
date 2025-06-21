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
} from 'lucide-react';

import { Link } from 'react-router-dom';

const SidePanel = ({ active }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleNavClick = () => {
    setTimeout(() => setIsOpen(false), 100); // auto-close menu on click
  };

  return (
    <>  
      {/* Simple Hamburger */}
      <button className="hamburger" onClick={toggleSidebar}>
        <Menu size={28} />
      </button>

      {/* Backdrop for mobile */}
      {isOpen && <div className="backdrop" onClick={handleNavClick}></div>}

      {/* Sidebar */}
      <aside className={`sidepanel ${isOpen ? 'open' : ''}`}>
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>
        <ul className="nav-links" onClick={handleNavClick}>
          <li className={active === 'Dashboard' ? 'active-link' : ''}>
            <LayoutDashboard />
            <span className="link-text">
              <Link to="/" className="link-text">Dashboard</Link>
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
          <li className={active === 'Restocks' ? 'active-link' : ''}>
            <RefreshCw />
            <span className="link-text">
              <Link to="/admin/restock" className="link-text">Restocks</Link>
            </span>
          </li>
          <li>
            <LogOut />
            <span className="link-text">Logout</span>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default SidePanel;
