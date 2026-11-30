import React from 'react';

export const StatusBar: React.FC<{ transparent?: boolean }> = ({ transparent }) => (
  <div className={`status-bar ${transparent ? 'status-bar-transparent' : ''}`}>
    <span>9:41</span>
    <div className="status-right">
      <span>5G</span>
      <div className="battery" aria-hidden="true">
        <div className="battery-fill" />
      </div>
    </div>
  </div>
);
