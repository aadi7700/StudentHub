// Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import ProfileDropdown from "./Profile/ProfileDropdown";

const Header = ({ user }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('userToken'); // or whatever key you use
    window.location.href = '/login';
  };

  const handleThemeToggle = () => {
    document.body.classList.toggle('dark-theme');
  };

  const handleSavedClick = () => {
    alert('Redirect to saved items or handle via navigation');
  };

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/videos">Videos</Link>
        <Link to="/news">News</Link>
        <Link to="/opportunities">Opportunities</Link>
        <Link to="/Login">Login</Link>
      </nav>

      <div className="user-info" style={{ position: 'relative' }}>
        {user && (
          <>
            <span onClick={() => setShowDropdown((prev) => !prev)} style={{ cursor: 'pointer' }}>
              👤 {user.name}
            </span>

            {showDropdown && (
              <ProfileDropdown
                onLogout={handleLogout}
                onThemeToggle={handleThemeToggle}
                onSavedClick={handleSavedClick}
              />
            )}
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
