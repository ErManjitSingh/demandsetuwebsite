import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Background Image Overlay */}
      <div className="footer-background">
        <div className="footer-overlay"></div>
      </div>
      
      {/* Main Footer Content */}
      <div className="footer-main-content">
        <div className="footer-content-wrapper">
          {/* Left Section - Branding */}
          <div className="footer-left-section">
            <div className="footer-brand">
              <h2 className="brand-logo">DemandSetu Tours</h2>
              <p className="brand-tagline">Choose Your Adventure, Make It Happen</p>
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="footer-middle-section">
            <div className="quick-links-section">
              <h3 className="section-heading">Quick Links</h3>
              <ul className="footer-links-list">
                <li><a href="#">About Us</a></li>
                <li><a href="#">We Are Hiring</a></li>
                <li><a href="#">Demandsetu Reviews</a></li>
                <li><a href="#">Terms & Conditions</a></li>
                <li><a href="#">Privacy Policies</a></li>
                <li><a href="#">Copyright Policies</a></li>
                <li className="fraud-warning">
                  <span className="warning-icon">⚠</span>
                  <a href="#">Beware of Frauds</a>
                </li>
              </ul>
            </div>
            
            <div className="brands-section">
              <h3 className="section-heading">For Brands</h3>
              <ul className="footer-links-list">
                <li><a href="#">Partner With Us</a></li>
                <li><a href="#">Destination Marketing</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Legal and Copyright */}
      <div className="footer-bottom-section">
        <div className="footer-bottom-content">
          <div className="legal-links">
            <a href="#">Terms of Use</a>
            <span className="separator">|</span>
            <a href="#">Privacy Policy</a>
            <span className="separator">|</span>
            <a href="#">Contact Us</a>
          </div>
          <div className="copyright-info">
            <p>© 2025 Demandsetu Tours. All rights reserved.</p>
            <p className="legal-disclaimer">
              The content and images used on this site are copyright protected and copyrights vest with the respective owners. Unauthorized use is prohibited and punishable by law.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
