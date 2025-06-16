import React, { useState } from 'react';
import './home.css';

const Home = () => {
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Query submitted successfully!');
    setShowModal(false);
  };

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

      {/* Featured Destinations Section */}
      <section className="featured-destinations">
        <div className="section-container">
          <div className="section-header">
            <h2>Featured Destinations</h2>
            <p>Popular destinations open to visitors from around the world</p>
          </div>
          <div className="destinations-grid">
            <div className="destination-card">
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1000&auto=format&fit=crop" alt="Bali, Indonesia" />
                <div className="card-badge">20% OFF</div>
              </div>
              <div className="card-details">
                <div className="location-info">
                  <h3>Bali, Indonesia</h3>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>4.8</span>
                  </div>
                </div>
                <div className="trip-info">
                  <div className="duration">
                    <i className="far fa-clock"></i>
                    <span>7 Days Trip</span>
                  </div>
                  <div className="price">
                    <span className="old-price">$1200</span>
                    <span className="current-price">$960</span>
                  </div>
                </div>
                <button 
                  className="query-button"
                  onClick={() => setShowModal(true)}
                >
                  Send Query
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop" alt="Venice, Italy" />
                <div className="card-badge">15% OFF</div>
              </div>
              <div className="card-details">
                <div className="location-info">
                  <h3>Venice, Italy</h3>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>4.7</span>
                  </div>
                </div>
                <div className="trip-info">
                  <div className="duration">
                    <i className="far fa-clock"></i>
                    <span>5 Days Trip</span>
                  </div>
                  <div className="price">
                    <span className="old-price">$850</span>
                    <span className="current-price">$722</span>
                  </div>
                </div>
                <button 
                  className="query-button"
                  onClick={() => setShowModal(true)}
                >
                  Send Query
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=1000&auto=format&fit=crop" alt="Paris, France" />
                <div className="card-badge">25% OFF</div>
              </div>
              <div className="card-details">
                <div className="location-info">
                  <h3>Paris, France</h3>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>4.9</span>
                  </div>
                </div>
                <div className="trip-info">
                  <div className="duration">
                    <i className="far fa-clock"></i>
                    <span>6 Days Trip</span>
                  </div>
                  <div className="price">
                    <span className="old-price">$1500</span>
                    <span className="current-price">$1125</span>
                  </div>
                </div>
                <button 
                  className="query-button"
                  onClick={() => setShowModal(true)}
                >
                  Send Query
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1000&auto=format&fit=crop" alt="Tokyo, Japan" />
                <div className="card-badge">30% OFF</div>
              </div>
              <div className="card-details">
                <div className="location-info">
                  <h3>Tokyo, Japan</h3>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>4.9</span>
                  </div>
                </div>
                <div className="trip-info">
                  <div className="duration">
                    <i className="far fa-clock"></i>
                    <span>8 Days Trip</span>
                  </div>
                  <div className="price">
                    <span className="old-price">$2000</span>
                    <span className="current-price">$1400</span>
                  </div>
                </div>
                <button 
                  className="query-button"
                  onClick={() => setShowModal(true)}
                >
                  Send Query
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop" alt="Santorini, Greece" />
                <div className="card-badge">25% OFF</div>
              </div>
              <div className="card-details">
                <div className="location-info">
                  <h3>Santorini, Greece</h3>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>4.8</span>
                  </div>
                </div>
                <div className="trip-info">
                  <div className="duration">
                    <i className="far fa-clock"></i>
                    <span>6 Days Trip</span>
                  </div>
                  <div className="price">
                    <span className="old-price">$1800</span>
                    <span className="current-price">$1350</span>
                  </div>
                </div>
                <button 
                  className="query-button"
                  onClick={() => setShowModal(true)}
                >
                  Send Query
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1578002171197-b59e5f5d0cb1?q=80&w=1000&auto=format&fit=crop" alt="Dubai, UAE" />
                <div className="card-badge">40% OFF</div>
              </div>
              <div className="card-details">
                <div className="location-info">
                  <h3>Dubai, UAE</h3>
                  <div className="rating">
                    <i className="fas fa-star"></i>
                    <span>4.7</span>
                  </div>
                </div>
                <div className="trip-info">
                  <div className="duration">
                    <i className="far fa-clock"></i>
                    <span>5 Days Trip</span>
                  </div>
                  <div className="price">
                    <span className="old-price">$2500</span>
                    <span className="current-price">$1500</span>
                  </div>
                </div>
                <button 
                  className="query-button"
                  onClick={() => setShowModal(true)}
                >
                  Send Query
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Query Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-modal" onClick={() => setShowModal(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h2>Send Your Query</h2>
            <form className="query-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Enter your full name"
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Enter your email"
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Contact Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="Enter your contact number"
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="people">Number of People</label>
                <select id="people" required>
                  <option value="">Select number of people</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5+">5+ People</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  placeholder="Enter your message"
                  rows="4"
                ></textarea>
              </div>
              <button type="submit" className="submit-button">
                Send Query
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
