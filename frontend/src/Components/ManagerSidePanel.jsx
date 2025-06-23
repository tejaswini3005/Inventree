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
  LogOut,
  Menu,
  ClipboardList,
  Warehouse,
  History,
} from 'lucide-react';

import { Link } from 'react-router-dom';

const ManagerSidePanel = ({ active }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleNavClick = () => {
    // Keep sidebar open on desktop view, only toggle on mobile
    if (window.innerWidth <= 768) {
      setTimeout(() => setIsOpen(false), 100);
    }
  };

  return (
    <>
      {/* Hamburger button for mobile */}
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
              <Link to="/manager" className="link-text">Dashboard</Link>
            </span>
          </li>
          <li className={active === 'Staff' ? 'active-link' : ''}>
            <ListOrdered />
            <span className="link-text">
              <Link to="/manager/staff" className="link-text">Staff</Link>
            </span>
          </li>
          <li className={active === 'Products' ? 'active-link' : ''}>
            <Store />
            <span className="link-text">
              <Link to="/manager/products" className="link-text">Products</Link>
            </span>
          </li>
          <li className={active === 'Sales' ? 'active-link' : ''}>
            <BarChart3 />
            <span className="link-text">
              <Link to="/manager/sales" className="link-text">Sales Report</Link>
            </span>
          </li>
          <li className={active === 'Orders' ? 'active-link' : ''}>
            <Package />
            <span className="link-text">
              <Link to="/manager/orders" className="link-text">Orders</Link>
            </span>
          </li>
          <li className={active === 'Returns' ? 'active-link' : ''}>
            <RotateCcw />
            <span className="link-text">
              <Link to="/manager/returns" className="link-text">Returns</Link>
            </span>
          </li>

          <li className={active === 'Returns History' ? 'active-link' : ''}>
            <History />
            <span className="link-text">
              <Link to="/manager/returnshistory" className="link-text">Returns History</Link>
            </span>
          </li>
          <li className={active === 'Restock' ? 'active-link' : ''}>
            <Warehouse />
            <span className="link-text">
              <Link to="/manager/request" className="link-text">Restock</Link>
            </span>
          </li>
          <li className={active === 'Assign Tasks' ? 'active-link' : ''}>
            <ClipboardList />
            <span className="link-text">
              <Link to="/manager/assigntask" className="link-text">Assign Tasks</Link>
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

export default ManagerSidePanel;
