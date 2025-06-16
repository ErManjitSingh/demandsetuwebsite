import React from 'react';
import './home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Header/Navigation */}
      <header className="header">
        <div className="nav-container">
          <div className="nav-left">
            <button className="menu-button">
              <i className="fas fa-bars"></i>
            </button>
            <div className="logo">
              Singleton
            </div>
          </div>
          <div className="nav-right">
            <button className="sign-in">Sign In</button>
            <button className="sign-up">Sign Up</button>
          </div>
        </div>
      </header>

      {/* Hero Banner Section */}
      <div className="hero-banner">
        <div className="banner-content">
          <h1>Explore the world</h1>
          <p>SEARCH THROUGH ONE MILLION TICKETS RIGHT NOW</p>
          
          {/* Search Form */}
          <div className="search-container">
            <div className="search-form">
              <input 
                type="text" 
                placeholder="From" 
                className="location-input"
              />
              <input 
                type="text" 
                placeholder="To" 
                className="destination-input"
              />
              <input 
                type="date" 
                className="date-input"
              />
              <select className="passengers-input">
                <option value="">Travelers</option>
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
              </select>
              <button className="search-button">
                Search
              </button>
            </div>
          </div>

          {/* Popular Places */}
          <div className="popular-places">
            <h3>POPULAR PLACES</h3>
            <div className="places-grid">
              <div className="place-card">
                <img src="/images/scandinavian-fjords.jpg" alt="Scandinavian Fjords" />
                <span>Scandinavian Fjords</span>
              </div>
              <div className="place-card">
                <img src="/images/norwegian-mountains.jpg" alt="Norwegian Mountains" />
                <span>Norwegian Mountains</span>
              </div>
              <div className="place-card">
                <img src="/images/new-york.jpg" alt="Fantastic New York" />
                <span>Fantastic New York</span>
              </div>
              <div className="place-card">
                <img src="/images/siberia.jpg" alt="Wild Siberia" />
                <span>Wild Siberia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
