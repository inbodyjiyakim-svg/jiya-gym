import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './NavBar.css';

const TABS = [
  { path: '/dashboard', label: 'HOME', icon: '⊞' },
  { path: '/character', label: 'CHAR', icon: '♟' },
  { path: '/report', label: 'REPORT', icon: '📊' },
  { path: '/ranking', label: 'RANK', icon: '★' },
];

export default function NavBar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      {TABS.map((tab) => (
        <button
          key={tab.path}
          className={`navbar-btn ${pathname === tab.path ? 'active' : ''}`}
          onClick={() => navigate(tab.path)}
        >
          <span className="navbar-icon">{tab.icon}</span>
          <span className="navbar-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
