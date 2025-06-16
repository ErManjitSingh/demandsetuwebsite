import React from 'react';

const HeroBanner = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="overlay"></div>
        <img
          src="https://plutotours.in/wp-content/uploads/2024/12/Incredible-Azerbaijan-with-FREE-Tickets-to-the-Fire-Temple-1-scaled.webp"
          alt="Azerbaijan Fire Temple"
          className="hero-image"
        />
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          Discover Your Next
          <span className="highlight"> Adventure</span>
        </h1>
        <p className="hero-subtitle">Explore the world's most stunning destinations</p>

        <div className="search-box">
          <div className="search-row">
            <div className="search-item">
              <i className="fas fa-plane-departure"></i>
              <div className="input-group">
                <label>From</label>
                <input type="text" placeholder="Departure city" />
              </div>
            </div>

            <div className="search-divider"></div>

            <div className="search-item">
              <i className="fas fa-plane-arrival"></i>
              <div className="input-group">
                <label>To</label>
                <input type="text" placeholder="Arrival city" />
              </div>
            </div>

            <div className="search-divider"></div>

            <div className="search-item">
              <i className="far fa-calendar-alt"></i>
              <div className="input-group">
                <label>Date</label>
                <input type="date" />
              </div>
            </div>

            <div className="search-divider"></div>

            <div className="search-item">
              <i className="fas fa-user-friends"></i>
              <div className="input-group">
                <label>Travelers</label>
                <select>
                  <option value="">Select</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4+ People</option>
                </select>
              </div>
            </div>
          </div>

          <button className="search-button">
            <i className="fas fa-search"></i>
            Search Flights
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Destinations</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">1M+</span>
            <span className="stat-label">Happy Travelers</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Support</span>
          </div>
        </div>
      </div>
    </section>

    // <div className="hero-section">
    //   <div className="hero-content">
    //     <h1>Experience Life Through Travel & Enjoyment</h1>
    //     <p>Discover Your Next Great Adventure, Become An Explorer</p>
    //     <div className="search-box">
    //       <input type="text" placeholder="Search Destinations..." />
    //       <button>Let's Go!</button>
    //     </div>
    //   </div>
    // </div>
  );
};

export default HeroBanner;
