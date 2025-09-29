import React from 'react';
import './LiveReward.css';

function LiveReward() {
  return (
    <div className="live-reward-container">
      <div className="live-reward-header">
        Live Reward
        <span className="live-badge">LIVE</span>
      </div>
      <table className="live-reward-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Reward</th>
            <th>Block</th>
            <th>Transaction</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {/* Table rows will be added dynamically */}
        </tbody>
      </table>
    </div>
  );
}

export default LiveReward; 