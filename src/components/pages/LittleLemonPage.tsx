import React, { useEffect } from 'react';
import './LittleLemonPage.css';
import traileaseImg from '../../assets/project_trailease.jpg';
import bucketlistImg from '../../assets/project_bucketlist.png';
import littleLemonImg from '../../assets/project_little_lemon.png';
import littleLemonMockupDesign from '../../assets/Screenshot 2026-06-25 162701.png';
import littleLemonMockupWireframe from '../../assets/Screenshot 2026-06-25 163046.png';

interface LittleLemonPageProps {
  onClose: () => void;
}

export const LittleLemonPage: React.FC<LittleLemonPageProps> = ({ onClose }) => {
  // Scroll to top when page is mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="littlelemon-page-container">
      {/* Back Button */}
      <button className="back-button" onClick={onClose} aria-label="Go back to portfolio">
        <span className="back-arrow">←</span>
        <span className="back-text">BACK TO WORK</span>
      </button>

      {/* Hero Section */}
      <section className="littlelemon-hero-section">
        <div className="littlelemon-hero-header">
          <h1 className="littlelemon-title">LITTLE LEMON</h1>
          <div className="littlelemon-meta">
            <span className="meta-label">Year</span>
            <span className="meta-value">2024</span>
          </div>
        </div>

        {/* Mockup Card */}
        <div className="littlelemon-mockup-card">
          <div className="mockup-image-wrapper">
            <img 
              src={littleLemonImg} 
              alt="Little Lemon Phone Mockup" 
              className="mockup-image"
            />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="littlelemon-overview-section">
        <div className="overview-left">
          <span className="section-dot-title">• OVERVIEW</span>
          <p className="overview-text">
            Little Lemon is a family-owned Mediterranean restaurant located in Chicago. They needed a seamless digital transformation of their traditional reservation and ordering system to better serve their growing modern customer base.
          </p>
        </div>
        <div className="overview-right">
          <div className="meta-info-item">
            <span className="meta-info-label">INDUSTRY</span>
            <span className="meta-info-value">Food</span>
          </div>
          <div className="meta-info-item">
            <span className="meta-info-label">SERVICE</span>
            <span className="meta-info-value">Responsive UI • User Research • User Flow</span>
          </div>
          <div className="meta-info-item">
            <span className="meta-info-label">DURATION</span>
            <span className="meta-info-value">2 weeks</span>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="littlelemon-problem-solution-section">
        <div className="prob-sol-row">
          <div className="prob-sol-col-left">
            <span className="section-dot-title">• PROBLEM</span>
          </div>
          <div className="prob-sol-col-right">
            <p className="prob-sol-text">
              Customers found the manual phone-in reservation process cumbersome, often leading to missed bookings and inefficient table management. The restaurant lacked a cohesive mobile experience for exploring the menu and ordering ahead, resulting in long wait times during peak hours.
            </p>
          </div>
        </div>
        <div className="prob-sol-row">
          <div className="prob-sol-col-left">
            <span className="section-dot-title">• SOLUTION</span>
          </div>
          <div className="prob-sol-col-right">
            <p className="prob-sol-text">
              A high-fidelity mobile application that prioritizes clarity and speed. The redesign introduced an intuitive booking flow, an interactive menu with vivid imagery, and a streamlined loyalty program. By digitizing these core touchpoints, Little Lemon increased booking efficiency by 40%.
            </p>
          </div>
        </div>
      </section>

      {/* UI Design Section */}
      <section className="littlelemon-ui-design-section">
        <div className="ui-design-header">
          <span className="section-dot-title">• UI DESIGN</span>
        </div>

        <div className="ui-design-grid">
          {/* High Fidelity Mockup Card */}
          <div className="ui-mockup-card image-mockup">
            <img src={littleLemonMockupDesign} alt="Little Lemon High Fidelity Design Mockups" className="mockup-img-full" />
          </div>

          {/* Wireframes Mockup Card */}
          <div className="ui-mockup-card image-mockup">
            <img src={littleLemonMockupWireframe} alt="Little Lemon Wireframes and Prototypes" className="mockup-img-full" />
          </div>
        </div>
      </section>

      {/* More Projects Section */}
      <section className="littlelemon-more-projects-section">
        <span className="more-projects-subtitle">PROJECTS</span>
        <h2 className="more-projects-title">CHECK OUT SOME MORE</h2>
        
        <div className="more-projects-grid">
          {/* Card 1: Trailease */}
          <a href="#/project/trailease" className="more-project-card" onClick={(e) => {
            e.preventDefault();
            window.location.hash = '#/project/trailease';
          }}>
            <div className="more-project-image-wrapper">
              <img src={traileaseImg} alt="Trailease Project" />
            </div>
            <h3 className="more-project-card-title">Trailease</h3>
            <p className="more-project-card-tags">Responsive UI • E-commerce</p>
          </a>

          {/* Card 2: Bucketlist */}
          <a href="#/project/bucketlist" className="more-project-card" onClick={(e) => {
            e.preventDefault();
            window.location.hash = '#/project/bucketlist';
          }}>
            <div className="more-project-image-wrapper">
              <img src={bucketlistImg} alt="Bucketlist Project" />
            </div>
            <h3 className="more-project-card-title">Bucketlist</h3>
            <p className="more-project-card-tags">Mobile Application • User Research</p>
          </a>
        </div>
      </section>

      {/* Footer Block */}
      <footer className="littlelemon-footer">
        <span className="footer-logo">Mahima Dhote</span>
        <span className="footer-copyright">
          © 2024 Sichika Lokhande. Every pixel has a purpose.
        </span>
        <div className="footer-socials">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          <a href="https://behance.net" target="_blank" rel="noopener noreferrer">BEHANCE</a>
          <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">DRIBBBLE</a>
        </div>
      </footer>
    </div>
  );
};
