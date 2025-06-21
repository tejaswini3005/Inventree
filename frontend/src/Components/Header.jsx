// import React from 'react';
// import {Bell} from 'lucide-react';
// import '../Stylesheets/Header.css';

// const Header = () => {
//   return (
//     <header className="header">
//       <div className="greeting">
//         <h2>Welcome back!</h2>
//       </div>
//       <div className="profile-actions">
//         <Bell size={20} color="#333" />
//         <div className="profile">
//           <div className="details">
//             <span>Adaline Lively </span>
//           </div>
//         </div>
//         <button className="add-widget-btn">Logs</button>
//       </div>
//     </header>
//   );
// }; 

// export default Header;
// src/Components/Header.jsx
import React from 'react';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom'; // ✅ Import Link
import '../Stylesheets/Header.css';

const Header = () => {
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
            <span>Adaline Lively</span>
          </div>
        </div>
        <Link to="/logs">
          <button className="add-widget-btn">Logs</button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
