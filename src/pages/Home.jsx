import React, { useState } from 'react';
import './home.css';
import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';
import FeaturedDestinations from '../components/FeaturedDestinations';

const Home = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);

  const handleOpenModal = destination => {
    setSelectedDestination(destination);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedDestination(null);
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Query submitted successfully!');
    handleCloseModal();
  };

  return (
    <div className="home-container">
      {/* Hero Banner Section */}
      <HeroBanner />

      {/* Travel Perfection Section */}
      {/* <TravelPerfection /> */}

      {/* Featured Destinations Section */}
      <FeaturedDestinations />

      {/* Add the new redesigned Footer */}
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
                <input type="text" id="name" placeholder="Enter your full name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <i className="fas fa-envelope"></i>
                  Email Address
                </label>
                <input type="email" id="email" placeholder="Enter your email" required />
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  <i className="fas fa-phone"></i>
                  Contact Number
                </label>
                <input type="tel" id="phone" placeholder="Enter your contact number" required />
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
