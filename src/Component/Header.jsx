import React, { useState } from 'react';
import './Header.css';
import logo from '../assets/logo (5).png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo Section - Visible on Desktop */}
        <div className="logo-section">
          <img src={logo} alt="Sol Incinerator" className="logo" />
          <span className="brand-name">Sol Incinerator</span>
        </div>

        {/* Hamburger Menu Button for Mobile */}
        <button 
          className={`hamburger-menu ${isMobileMenuOpen ? 'open' : ''}`} 
          onClick={toggleMobileMenu}
          aria-label="Toggle Mobile Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="#about" className="nav-link active" onClick={toggleMobileMenu}>About</a>
          <a href="#how-it-works" className="nav-link" onClick={toggleMobileMenu}>How it works</a>
          <a href="#safety" className="nav-link" onClick={toggleMobileMenu}>Safety</a>
          <a href="#instructions" className="nav-link" onClick={toggleMobileMenu}>Instructions</a>
        </nav>

        {/* Live Indicator - Visible on Desktop */}
        <div className="live-indicator">
          <span className="live-dot"></span>
          <span className="live-text">LIVE</span>
        </div>
      </div>
    </header>
  );
};

export default Header;