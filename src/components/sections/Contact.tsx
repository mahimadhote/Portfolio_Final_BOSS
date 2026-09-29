import React from 'react';
import './Contact.css';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact-section">
      {/* Centered Large Typography Content */}
      <div className="contact-center-content container">
        <h2 className="contact-heading">
          LET'S WORK
          <br />
          TOGETHER
        </h2>
        <a href="mailto:mahidhote2004@gmail.com" className="contact-email">
          mahidhote2004@gmail.com
        </a>
      </div>

      {/* Footer Block */}
      <footer className="footer container">
        <div className="footer-divider"></div>
        <div className="footer-content">
          {/* Social Links on Left */}
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/mahima-dhote-217532245" target="_blank" rel="noopener noreferrer" className="footer-link-item">
              LINKEDIN
            </a>
            <a href="https://www.behance.net/mahidhote" target="_blank" rel="noopener noreferrer" className="footer-link-item">
              BEHANCE
            </a>
            <a href="/Mahima_Dhote_Resume.pdf" target="_blank" rel="noopener noreferrer" className="footer-link-item">
              RESUME
            </a>
          </div>

          {/* Copyright on Right */}
          <span className="footer-copyright">
            © 2024 MAHIMA DHOTE — ALL RIGHTS RESERVED
          </span>
        </div>
      </footer>
    </section>
  );
};
