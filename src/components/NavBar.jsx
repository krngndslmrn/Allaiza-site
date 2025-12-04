import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const NavBar = ({ onMenuToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    onMenuToggle?.(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🚗 <span>AutoDrive</span>
        </Link>
        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              🏠 Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              ℹ️ About
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/services" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              🔧 Services
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/listing" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              🚗 Cars
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/order" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              📋 Order
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/testimonials" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              ⭐ Reviews
            </Link>
          </li>
          <li className="nav-item">
            <a href="/#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              📧 Contact
            </a>
          </li>
        </ul>
        <button className="menu-toggle" onClick={handleMenuToggle}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
