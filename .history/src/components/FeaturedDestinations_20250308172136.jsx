import React from 'react';
import './FeaturedDestinations.css';

const FeaturedDestinations = () => {
  return (
    <section className="featured-section">
      <h2>Dive Into The Beauty Of The World</h2>
      <p>It is a long established fact that page when looking at its layout</p>
      
      <div className="destinations-slider">
        <div className="destination-card">
          <img src="/images/grand-canyon.jpg" alt="Grand Canyon" />
          <div className="card-content">
            <h3>Grand Canyon</h3>
            <p>$650</p>
            <div className="rating">★★★★★ 4.5</div>
          </div>
        </div>
        {/* More destination cards */}
      </div>
      <div className="slider-controls">
        <button className="prev">←</button>
        <button className="next">→</button>
      </div>
    </section>
  );
};

export default FeaturedDestinations; 