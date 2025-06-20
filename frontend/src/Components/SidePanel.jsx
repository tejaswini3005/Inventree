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
  Menu
} from 'lucide-react';

const SidePanel = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <button className="hamburger" onClick={toggleSidebar}>
        <Menu size={28} />
      </button>

    
      {isOpen && <div className="backdrop" onClick={closeSidebar}></div>}

      <aside className={`sidepanel ${isOpen ? 'open' : ''}`}>
        <div className="logo"><img src={logo} alt="logo" /></div>
        <ul className="nav-links" onClick={closeSidebar}>
          <li className={props.active === 'Dashboard' ? 'active-link' : ''}>
            <LayoutDashboard /><span className="link-text">Dashboard</span>
          </li>
          <li className={props.active === 'Categories' ? 'active-link' : ''}>
            <ListOrdered /><span className="link-text">Categories</span>
          </li>
          <li className={props.active === 'Stores' ? 'active-link' : ''}>
            <Store /><span className="link-text">Stores</span>
          </li>
          <li className={props.active === 'Sales' ? 'active-link' : ''}>
            <BarChart3 /><span className="link-text">Sales Report</span>
          </li>
          <li className={props.active === 'Orders' ? 'active-link' : ''}>
            <Package /><span className="link-text">Orders</span>
          </li>
          <li className={props.active === 'Returns' ? 'active-link' : ''}>
            <RotateCcw /><span className="link-text">Returns</span>
          </li>
          <li className={props.active === 'Restocks' ? 'active-link' : ''}>
            <RefreshCw /><span className="link-text">Restocks</span>
          </li>
          <li><LogOut /><span className="link-text">Logout</span></li>
        </ul>
      </aside>
    </>
  );
};

export default SidePanel;
