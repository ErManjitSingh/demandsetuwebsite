import React from 'react';
import './ContactForm.css';

const ContactForm = () => {
  return (
    <section className="contact-section">
      <div className="contact-content">
        <h2>Do You Have Any Question Feel Free To Ask</h2>
        <form>
          <input type="text" placeholder="Name" />
          <input type="tel" placeholder="Phone" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button type="submit">Submit →</button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm; 