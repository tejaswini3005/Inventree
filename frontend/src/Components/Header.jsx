import React from 'react';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../Stylesheets/Header.css';

const Header = (props) => {
  return (
    <header className="header">
      <div className="greeting">
        <h2>Welcome back!</h2>
      </div>
      <div className="profile-actions">
        <Link to="/notifications" className="notification-link">
          <Bell size={20} color="#333" />
        </Link>
        <div className="profile">
          <div className="details">
            <span>Mehadia Sales</span>
          </div>
        </div>
        <Link to="/logs">
          {props.staff === undefined && <button className="add-widget-btn">Logs</button>}
        </Link>
      </div>
    </header>
  );
};

export default Header;
