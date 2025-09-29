import React from 'react';
import './HowToBurn.css';
import walletIcon from '../assets/about6.png';
import selectIcon from '../assets/about7.png';
import confirmIcon from '../assets/about8.png';
import rewardIcon from '../assets/abou9.png';

const HowToBurn = () => {
  return (
    <section className="how-to-burn">
      <div className="how-to-burn-container">
        <div className="how-to-burn-content">
          <h2 className="section-title">How to burn tokens</h2>
          
          <div className="steps-grid">
            {/* Step 1 - Connect Wallet */}
            <div className="step-card">
              <div className="step-icon">
                <img src={walletIcon} alt="Wallet Icon" className="icon-image" />
              </div>
              <h3 className="step-title">Connect Wallet</h3>
              <p className="step-description">
                Connect your Solana wallet to access the burning interface. We support all major wallets.
              </p>
              <div className="step-number">Step 1</div>
            </div>

            {/* Step 2 - Select Tokens */}
            <div className="step-card">
              <div className="step-icon">
                <img src={selectIcon} alt="Select Icon" className="icon-image" />
              </div>
              <h3 className="step-title">Select Tokens</h3>
              <p className="step-description">
                Choose which tokens you want to burn from your wallet balance
              </p>
              <div className="step-number">Step 2</div>
            </div>

            {/* Step 3 - Confirm Burn */}
            <div className="step-card">
              <div className="step-icon">
                <img src={rewardIcon} alt="rewardIcon" className="icon-image" />
              </div>
              <h3 className="step-title">Confirm Burn</h3>
              <p className="step-description">
                Review the transaction details and confirm the burning process. This action is permanent and irreversible.
              </p>
              <div className="step-number">Step 3</div>
            </div>

            {/* Step 4 - Get Reward */}
            <div className="step-card">
              <div className="step-icon">
                <img src={confirmIcon} alt="confirmIcon" className="icon-image" />
              </div>
              <h3 className="step-title">Get Reward</h3>
              <p className="step-description">
                Receive your SOL reward instantly after burning tokens successfully!
              </p>
              <div className="step-number">Step 4</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToBurn;