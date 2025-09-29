import React from 'react';
import './Hero.css';
import homeImage from '../assets/home.png';

const Hero = () => {
  return (
    <section className="hero" style={{ background: '#000000', position: 'relative' }}>
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Sol Incinerator
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #FF00FF 0%, #3B82F6 50%, #00FFFF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent'
            }}>Burn</span> Tokens
            <br />
            and get rewards
          </h1>
          
          <p className="hero-description">
            Safely burn unwanted tokens and earn rewards for reducing supply. Get compensated for making tokens more scarce.
          </p>
          
          <button style={{
            background: 'linear-gradient(135deg, #D946EF 0%, #3B82F6 50%, #06B6D4 100%)',
            border: 'none',
            padding: '16px 32px',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '16px',
            fontWeight: '600',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            maxWidth: '100%',
            width: 'auto',
            '@media (max-width: 480px)': {
              padding: '14px 24px',
              fontSize: '14px'
            }
          }}>
            START BURNING
          </button>
        </div>

        {/* Right Image */}
        <div className="hero-image">
          <img src={homeImage} alt="Sol Incinerator Character" className="home-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;