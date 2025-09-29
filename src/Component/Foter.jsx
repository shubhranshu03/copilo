import React from 'react';
import './Foter.css';
import logo from '../assets/logo (5).png';

function Foter() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-center">
          <div className="footer-logo">
            <img src={logo} alt="Sol Incinerator Logo" />
            <span>Sol Incinerator</span>
            <span className="live-badge">LIVE</span>
          </div>
          <div className="footer-nav">
            <a href="#about" className="active">About</a>
            <a href="#how-it-works">How it works</a>
            <a href="#safety">Safety</a>
            <a href="#instructions">Instructions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Foter;
