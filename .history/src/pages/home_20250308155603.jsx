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
                <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1000&auto=format&fit=crop" alt="Scandinavian Fjords" />
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h4>Scandinavian Fjords</h4>
                  <p>Starting from $599</p>
                </div>
              </div>
              <div className="place-card">
                <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1000&auto=format&fit=crop" alt="Norwegian Mountains" />
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h4>Norwegian Mountains</h4>
                  <p>Starting from $499</p>
                </div>
              </div>
              <div className="place-card">
                <img src="https://images.unsplash.com/photo-1522083165195-3424ed129620?q=80&w=1000&auto=format&fit=crop" alt="New York" />
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h4>Fantastic New York</h4>
                  <p>Starting from $699</p>
                </div>
              </div>
              <div className="place-card">
                <img src="https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=1000&auto=format&fit=crop" alt="Siberia" />
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h4>Wild Siberia</h4>
                  <p>Starting from $799</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
