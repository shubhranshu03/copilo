import React from 'react';
import './About.css';
import about1 from '../assets/about1.png';
import about2 from '../assets/about2.png';
import about4 from '../assets/about4.png';
import about3 from '../assets/about3.png';

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        {/* First Row */}
        <div className="about-row">
          {/* About Sol Incinerator Card */}
          <div className="about-card">
            <div className="card-icon">
              <img src={about2} alt="Globe Icon" className="icon-image" />
            </div>
            <div className="card-content">
              <h3 className="card-title">About Sol Incinerator</h3>
              <p className="card-description">
                Sol Incinerator provides a secure and reliable token burning service 
                on the Solana blockchain. Our platform helps projects and 
                individuals permanently remove tokens from circulation, increasing 
                scarcity and value.
              </p>
            </div>
          </div>

          {/* Safety Card */}
          <div className="about-card">
            <div className="card-icon">
              <img src={about3} alt="Security Icon" className="icon-image" />
            </div>
            <div className="card-content">
              <div className="card-header">
                <h3 className="card-title">Safety</h3>
                {/* Removed safety badge */}
              </div>
              <p className="card-description">
                Our burning process is completely secure and 
                verified on-chain. All burned tokens are sent to 
                a null address and permanently removed from 
                circulation.
              </p>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="about-row">
          {/* Full Width Service Card */}
          <div className="about-card full-width-service-card">
            <div className="service-content">
              <div className="service-icon">
                <img src={about1} alt="Sol Incinerator Icon" className="service-icon-image" />
              </div>
              <h3 className="service-title">
                <span className="sol-incinerator">Sol Incinerator</span> your 
                Trusted Token 
                Burning Service
              </h3>
              <p className="service-description">
                Sol Incinerator provides the most secure and 
                efficient way to permanently burn tokens on 
                the Solana blockchain with full transparency.
              </p>
            </div>
            <div className="service-background">
              <img src={about4} alt="Sol Incinerator Background" className="background-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;