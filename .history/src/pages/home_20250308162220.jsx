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
              {/* Top Image Section */}
              <div className="card-image-section">
                <img src="path-to-destination-image.jpg" alt="Destination" />
                <div className="card-image-overlay">
                  <div className="top-bar">
                    <button className="back-btn">
                      <i className="fas fa-chevron-left"></i>
                    </button>
                    <div className="action-buttons">
                      <button className="share-btn">
                        <i className="fas fa-share-alt"></i>
                      </button>
                      <button className="bookmark-btn">
                        <i className="far fa-bookmark"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="destination-info">
                    <h2>Best of Udupi</h2>
                    <p>Udupi, Karnataka</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.2 (24)</span>
                      </div>
                      <div className="price">
                        <span>₹ 8.5k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guide Section */}
              <div className="guide-section">
                <img src="path-to-guide-image.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Anurag Vishwakarma</p>
                  <p className="guide-followers">10k followers</p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="navigation-tabs">
                <button className="nav-tab active">Day 1</button>
                <button className="nav-tab">Day 2</button>
                <button className="nav-tab">Day 3</button>
                <button className="nav-tab">Accommodation</button>
              </div>

              {/* Content Tabs */}
              <div className="content-tabs">
                <button className="content-tab active">Places covered</button>
                <button className="content-tab">Travel details</button>
              </div>

              {/* Places Content */}
              <div className="places-content">
                <div className="place-item">
                  <div className="place-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="place-details">
                    <h4>ABC Bus stand</h4>
                    <p>Travel by bus from here</p>
                    <div className="travel-info">
                      <span><i className="fas fa-bus"></i> 2.5 km • 20mins by Bus • ₹100</span>
                    </div>
                  </div>
                </div>

                <div className="travel-line"></div>

                <div className="place-item">
                  <div className="place-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="place-details">
                    <h4>Malpe Beach</h4>
                    <p>Travel by boat from here</p>
                    <div className="travel-info">
                      <span><i className="fas fa-ship"></i> 30mins by Boat • ₹50</span>
                    </div>
                  </div>
                </div>

                <div className="travel-line"></div>

                <div className="place-item">
                  <div className="place-icon destination">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="place-details">
                    <h4>St Mary's Island</h4>
                    <button className="see-details-btn">See travel details</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-header">
                <div className="location-meta">
                  <h3>Venice, Italy</h3>
                  <p className="location-subtitle">Venice, Italy</p>
                </div>
                <div className="card-actions">
                  <button className="action-btn share">
                    <i className="fas fa-share-alt"></i>
                  </button>
                  <button className="action-btn bookmark">
                    <i className="far fa-bookmark"></i>
                  </button>
                </div>
              </div>
              <div className="rating-price">
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.7</span>
                  <span className="review-count">(12)</span>
                </div>
                <div className="price">
                  <span>₹ 7.2k</span>
                  <span className="price-meta">/person</span>
                </div>
              </div>
              <div className="guide-info">
                <img src="https://randomuser.me/api/portraits/men/2.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-details">
                  <p className="guide-name">Michael Johnson</p>
                  <p className="guide-followers">8k followers</p>
                </div>
              </div>
              <div className="trip-navigation">
                <button className="nav-btn active">Day 1</button>
                <button className="nav-btn">Day 2</button>
                <button className="nav-btn">Day 3</button>
                <button className="nav-btn">Accommodation</button>
              </div>
              <div className="content-tabs">
                <button className="tab-btn active">Places covered</button>
                <button className="tab-btn">Travel details</button>
              </div>
              <button 
                className="query-button"
                onClick={() => setShowModal(true)}
              >
                Book Now
              </button>
            </div>

            <div className="destination-card">
              <div className="card-header">
                <div className="location-meta">
                  <h3>Paris, France</h3>
                  <p className="location-subtitle">Paris, France</p>
                </div>
                <div className="card-actions">
                  <button className="action-btn share">
                    <i className="fas fa-share-alt"></i>
                  </button>
                  <button className="action-btn bookmark">
                    <i className="far fa-bookmark"></i>
                  </button>
                </div>
              </div>
              <div className="rating-price">
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.9</span>
                  <span className="review-count">(20)</span>
                </div>
                <div className="price">
                  <span>₹ 11.2k</span>
                  <span className="price-meta">/person</span>
                </div>
              </div>
              <div className="guide-info">
                <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-details">
                  <p className="guide-name">Emily Davis</p>
                  <p className="guide-followers">7k followers</p>
                </div>
              </div>
              <div className="trip-navigation">
                <button className="nav-btn active">Day 1</button>
                <button className="nav-btn">Day 2</button>
                <button className="nav-btn">Day 3</button>
                <button className="nav-btn">Accommodation</button>
              </div>
              <div className="content-tabs">
                <button className="tab-btn active">Places covered</button>
                <button className="tab-btn">Travel details</button>
              </div>
              <button 
                className="query-button"
                onClick={() => setShowModal(true)}
              >
                Book Now
              </button>
            </div>

            <div className="destination-card">
              <div className="card-header">
                <div className="location-meta">
                  <h3>Tokyo, Japan</h3>
                  <p className="location-subtitle">Tokyo, Japan</p>
                </div>
                <div className="card-actions">
                  <button className="action-btn share">
                    <i className="fas fa-share-alt"></i>
                  </button>
                  <button className="action-btn bookmark">
                    <i className="far fa-bookmark"></i>
                  </button>
                </div>
              </div>
              <div className="rating-price">
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.9</span>
                  <span className="review-count">(18)</span>
                </div>
                <div className="price">
                  <span>₹ 14k</span>
                  <span className="price-meta">/person</span>
                </div>
              </div>
              <div className="guide-info">
                <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-details">
                  <p className="guide-name">Sophia Wilson</p>
                  <p className="guide-followers">6k followers</p>
                </div>
              </div>
              <div className="trip-navigation">
                <button className="nav-btn active">Day 1</button>
                <button className="nav-btn">Day 2</button>
                <button className="nav-btn">Day 3</button>
                <button className="nav-btn">Accommodation</button>
              </div>
              <div className="content-tabs">
                <button className="tab-btn active">Places covered</button>
                <button className="tab-btn">Travel details</button>
              </div>
              <button 
                className="query-button"
                onClick={() => setShowModal(true)}
              >
                Book Now
              </button>
            </div>

            <div className="destination-card">
              <div className="card-header">
                <div className="location-meta">
                  <h3>Santorini, Greece</h3>
                  <p className="location-subtitle">Oia, Santorini</p>
                </div>
                <div className="card-actions">
                  <button className="action-btn share">
                    <i className="fas fa-share-alt"></i>
                  </button>
                  <button className="action-btn bookmark">
                    <i className="far fa-bookmark"></i>
                  </button>
                </div>
              </div>
              <div className="rating-price">
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.8</span>
                  <span className="review-count">(16)</span>
                </div>
                <div className="price">
                  <span>₹ 13.5k</span>
                  <span className="price-meta">/person</span>
                </div>
              </div>
              <div className="guide-info">
                <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-details">
                  <p className="guide-name">James Brown</p>
                  <p className="guide-followers">5k followers</p>
                </div>
              </div>
              <div className="trip-navigation">
                <button className="nav-btn active">Day 1</button>
                <button className="nav-btn">Day 2</button>
                <button className="nav-btn">Day 3</button>
                <button className="nav-btn">Accommodation</button>
              </div>
              <div className="content-tabs">
                <button className="tab-btn active">Places covered</button>
                <button className="tab-btn">Travel details</button>
              </div>
              <button 
                className="query-button"
                onClick={() => setShowModal(true)}
              >
                Book Now
              </button>
            </div>

            <div className="destination-card">
              <div className="card-header">
                <div className="location-meta">
                  <h3>Dubai, UAE</h3>
                  <p className="location-subtitle">Dubai, UAE</p>
                </div>
                <div className="card-actions">
                  <button className="action-btn share">
                    <i className="fas fa-share-alt"></i>
                  </button>
                  <button className="action-btn bookmark">
                    <i className="far fa-bookmark"></i>
                  </button>
                </div>
              </div>
              <div className="rating-price">
                <div className="rating">
                  <i className="fas fa-star"></i>
                  <span>4.7</span>
                  <span className="review-count">(14)</span>
                </div>
                <div className="price">
                  <span>₹ 15k</span>
                  <span className="price-meta">/person</span>
                </div>
              </div>
              <div className="guide-info">
                <img src="https://randomuser.me/api/portraits/men/4.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-details">
                  <p className="guide-name">Robert Miller</p>
                  <p className="guide-followers">4k followers</p>
                </div>
              </div>
              <div className="trip-navigation">
                <button className="nav-btn active">Day 1</button>
                <button className="nav-btn">Day 2</button>
                <button className="nav-btn">Day 3</button>
                <button className="nav-btn">Accommodation</button>
              </div>
              <div className="content-tabs">
                <button className="tab-btn active">Places covered</button>
                <button className="tab-btn">Travel details</button>
              </div>
              <button 
                className="query-button"
                onClick={() => setShowModal(true)}
              >
                Book Now
              </button>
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
              
              <button type="submit" className="submit-button">
                <span className="button-text">Submit Query</span>
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
