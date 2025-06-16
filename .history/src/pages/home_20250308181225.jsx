import React, { useState } from 'react';
import './home.css';
import Header from '../components/Header';
import GroupCallbackBanner from '../components/GroupCallbackBanner';
import Footer from '../components/Footer';

const Home = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);

  const handleOpenModal = (destination) => {
    setSelectedDestination(destination);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedDestination(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Query submitted successfully!');
    handleCloseModal();
  };

  return (
    <div className="home-container">
      <Header />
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
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1579931794097-0ad001e51edb?q=80&w=1000&auto=format&fit=crop" alt="Udupi" />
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

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Anurag Vishwakarma</p>
                  <p className="guide-followers">10k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("Best of Udupi")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1514896856000-91cb6de818e0?q=80&w=1000&auto=format&fit=crop" alt="Venice" />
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
                    <h2>Venice, Italy</h2>
                    <p>Venice, Italy</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.7 (12)</span>
                      </div>
                      <div className="price">
                        <span>₹ 7.2k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/men/2.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Michael Johnson</p>
                  <p className="guide-followers">8k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("Venice, Italy")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop" alt="Paris" />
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
                    <h2>Paris, France</h2>
                    <p>Paris, France</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.9 (20)</span>
                      </div>
                      <div className="price">
                        <span>₹ 11.2k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Emily Davis</p>
                  <p className="guide-followers">7k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("Paris, France")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1522083165195-3424ed129620?q=80&w=1000&auto=format&fit=crop" alt="New York" />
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
                    <h2>New York City</h2>
                    <p>New York, USA</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.8 (18)</span>
                      </div>
                      <div className="price">
                        <span>₹ 15.5k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">John Smith</p>
                  <p className="guide-followers">12k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("New York City")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=1000&auto=format&fit=crop" alt="Siberia" />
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
                    <h2>Wild Siberia</h2>
                    <p>Siberia, Russia</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.6 (14)</span>
                      </div>
                      <div className="price">
                        <span>₹ 12.8k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/men/4.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Alexander Petrov</p>
                  <p className="guide-followers">6k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("Wild Siberia")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1000&auto=format&fit=crop" alt="Norway" />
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
                    <h2>Norwegian Fjords</h2>
                    <p>Bergen, Norway</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.9 (22)</span>
                      </div>
                      <div className="price">
                        <span>₹ 14.2k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Sofia Hansen</p>
                  <p className="guide-followers">9k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("Norwegian Fjords")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Add the banner here */}
          <GroupCallbackBanner />

          <div className="destinations-grid">
            {/* Remaining 3 cards */}
            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1522083165195-3424ed129620?q=80&w=1000&auto=format&fit=crop" alt="New York" />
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
                    <h2>New York City</h2>
                    <p>New York, USA</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.8 (18)</span>
                      </div>
                      <div className="price">
                        <span>₹ 15.5k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">John Smith</p>
                  <p className="guide-followers">12k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("New York City")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=1000&auto=format&fit=crop" alt="Siberia" />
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
                    <h2>Wild Siberia</h2>
                    <p>Siberia, Russia</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.6 (14)</span>
                      </div>
                      <div className="price">
                        <span>₹ 12.8k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/men/4.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Alexander Petrov</p>
                  <p className="guide-followers">6k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("Wild Siberia")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>

            <div className="destination-card">
              <div className="card-image-section">
                <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1000&auto=format&fit=crop" alt="Norway" />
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
                    <h2>Norwegian Fjords</h2>
                    <p>Bergen, Norway</p>
                    <div className="rating-container">
                      <div className="rating">
                        <i className="fas fa-star"></i>
                        <span>4.9 (22)</span>
                      </div>
                      <div className="price">
                        <span>₹ 14.2k</span>
                        <span>/person</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="guide-section">
                <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="Guide" className="guide-avatar" />
                <div className="guide-info">
                  <p className="guide-name">Sofia Hansen</p>
                  <p className="guide-followers">9k followers</p>
                </div>
              </div>
              <div className="query-section">
                <button 
                  className="query-button"
                  onClick={() => handleOpenModal("Norwegian Fjords")}
                >
                  <span>Send Query</span>
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add the Footer component at the bottom */}
      <Footer />

      {/* Query Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Send Query for {selectedDestination}</h2>
              <button className="close-modal" onClick={handleCloseModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form className="query-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">
                  <i className="fas fa-user"></i>
                  Full Name
                </label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Enter your full name"
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <i className="fas fa-envelope"></i>
                  Email Address
                </label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Enter your email"
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  <i className="fas fa-phone"></i>
                  Contact Number
                </label>
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="Enter your contact number"
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="people">
                  <i className="fas fa-users"></i>
                  Number of People
                </label>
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
                <span>Submit Query</span>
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
