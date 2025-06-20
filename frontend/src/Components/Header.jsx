import React from 'react';
import {Bell} from 'lucide-react';
import '../Stylesheets/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="greeting">
        <h2>Welcome back!</h2>
      </div>
      <div className="profile-actions">
        <Bell size={20} color="#333" />
        <div className="profile">
          <div className="details">
            <span>Adaline Lively </span>
          </div>
        </div>
        <button className="add-widget-btn">Logs</button>
      </div>
    </header>
  );
}; 

export default Header;
