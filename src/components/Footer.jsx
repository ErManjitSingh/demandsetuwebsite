import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-hero">
          <h1>Choose Your Adventure, Make It Happen.</h1>
          <div className="cta-buttons">
            <button className="btn-signup">Sign Up</button>
            <button className="btn-login">Login</button>
          </div>
        </div>

        <div className="subscribe-section">
          <h2>Subscribe To Join Us</h2>
          <div className="subscribe-form">
            <input type="email" placeholder="Type Email" />
            <button type="submit">
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <p>
              It is a long established fact that a reader will be distracted by the readable
              content.
            </p>
            <div className="social-links">
              <a href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3>General</h3>
            <ul>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Case Studies</a>
              </li>
              <li>
                <a href="#">Locations</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Services</h3>
            <ul>
              <li>
                <a href="#">Digital Marketing</a>
              </li>
              <li>
                <a href="#">Website Design</a>
              </li>
              <li>
                <a href="#">Shopify Websites</a>
              </li>
              <li>
                <a href="#">Ecommerce PPC</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Company</h3>
            <ul>
              <li>
                <a href="#">Locations</a>
              </li>
              <li>
                <a href="#">Acceptable Use Policy</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>DemandSetu © 2025. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
