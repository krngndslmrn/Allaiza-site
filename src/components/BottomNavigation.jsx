import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNavigation = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bottom-navigation">
      <Link 
        to="/" 
        className={`bottom-nav-item ${isActive('/') ? 'active' : ''}`}
      >
        <span className="nav-icon">🏠</span>
        <span className="nav-label">Home</span>
      </Link>

      <Link 
        to="/listing" 
        className={`bottom-nav-item ${isActive('/listing') ? 'active' : ''}`}
      >
        <span className="nav-icon">🚗</span>
        <span className="nav-label">Cars</span>
      </Link>

      <Link 
        to="/about" 
        className={`bottom-nav-item ${isActive('/about') ? 'active' : ''}`}
      >
        <span className="nav-icon">ℹ️</span>
        <span className="nav-label">About</span>
      </Link>

      <Link 
        to="/services" 
        className={`bottom-nav-item ${isActive('/services') ? 'active' : ''}`}
      >
        <span className="nav-icon">🔧</span>
        <span className="nav-label">Services</span>
      </Link>

      <Link 
        to="/order" 
        className={`bottom-nav-item ${isActive('/order') ? 'active' : ''}`}
      >
        <span className="nav-icon">📋</span>
        <span className="nav-label">Order</span>
      </Link>
    </nav>
  );
};

export default BottomNavigation;
