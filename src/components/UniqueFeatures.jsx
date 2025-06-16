import React from 'react';
import './UniqueFeatures.css';

const UniqueFeatures = () => {
  return (
    <section className="features-section">
      <h2>Unique Features For Unique Adventures</h2>
      <div className="features-grid">
        <div className="feature-card">
          <div className="icon">🎯</div>
          <h3>Optimize Your Route</h3>
          <p>For the best route auto-generated</p>
        </div>
        {/* More feature cards */}
      </div>
    </section>
  );
};

export default UniqueFeatures;
