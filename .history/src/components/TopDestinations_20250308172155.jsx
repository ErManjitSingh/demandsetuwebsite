import React from 'react';
import './TopDestinations.css';

const TopDestinations = () => {
  return (
    <section className="top-destinations">
      <h2>Top Destination</h2>
      <div className="destination-filters">
        <button className="active">Scotland</button>
        <button>England</button>
        <button>Bangkok</button>
        {/* More filter buttons */}
      </div>
      <div className="destinations-grid">
        {/* Destination cards */}
      </div>
    </section>
  );
};

export default TopDestinations; 