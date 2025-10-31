// components/ProfileDropdown.jsx
import React from 'react';

const ProfileDropdown = ({ onLogout, onThemeToggle, onSavedClick }) => {
  return (
    <div style={styles.dropdown}>
      <div style={styles.item} onClick={onThemeToggle}>🌓 Toggle Theme</div>
      <div style={styles.item} onClick={onSavedClick}>💾 Saved</div>
      <div style={styles.item} onClick={onLogout}>🚪 Logout</div>
    </div>
  );
};

const styles = {
  dropdown: {
    position: 'absolute',
    top: '50px',
    right: '10px',
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '6px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    zIndex: 1000,
    minWidth: '150px',
  },
  item: {
    padding: '10px 15px',
    cursor: 'pointer',
    borderBottom: '1px solid #eee',
  },
};

export default ProfileDropdown;
