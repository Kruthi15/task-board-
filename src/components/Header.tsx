import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <Link to="/boards" className="logo">
          <h1>Task Board App</h1>
        </Link>
        <nav className="nav">
          <Link 
            to="/boards" 
            className={location.pathname === '/boards' ? 'nav-link active' : 'nav-link'}
          >
            Boards
          </Link>
          <Link 
            to="/profile" 
            className={location.pathname === '/profile' ? 'nav-link active' : 'nav-link'}
          >
            Profile
          </Link>
          <Link 
            to="/analytics" 
            className={location.pathname === '/analytics' ? 'nav-link active' : 'nav-link'}
          >
            Analytics
          </Link>
          <Link 
            to="/settings" 
            className={location.pathname === '/settings' ? 'nav-link active' : 'nav-link'}
          >
            Settings
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;