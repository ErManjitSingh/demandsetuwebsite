import React from 'react';
import './GroupCallbackBanner.css';

const GroupCallbackBanner = () => {
  return (
    <div className="callback-banner">
      <div className="banner-content">
        <div className="banner-text">
          <h2>Bigger Group? Get special offers up to 50% Off!</h2>
          <p>We create unforgettable adventures, customised for your group.</p>
          <button className="callback-button">Get A Callback</button>
        </div>
        <div className="banner-images">
          <img 
            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1000&auto=format&fit=crop"
            alt="Group enjoying sunset"
            className="group-image"
          />
          <img 
            src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1000&auto=format&fit=crop"
            alt="Friends celebrating"
            className="celebration-image"
          />
        </div>
      </div>
    </div>
  );
};

export default GroupCallbackBanner; 