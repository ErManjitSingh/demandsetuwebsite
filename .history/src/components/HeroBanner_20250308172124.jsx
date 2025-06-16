import React from 'react';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>Experience Life Through Travel & Enjoyment</h1>
        <p>Discover Your Next Great Adventure, Become An Explorer</p>
        <div className="search-box">
          <input type="text" placeholder="Search Destinations..." />
          <button>Let's Go!</button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner; 