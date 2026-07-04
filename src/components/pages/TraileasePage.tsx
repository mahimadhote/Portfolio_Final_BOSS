import React, { useEffect } from 'react';
import './TraileasePage.css';
import traileaseImg from '../../assets/project_trailease.jpg';
import bucketlistImg from '../../assets/project_bucketlist.png';
import littleLemonImg from '../../assets/project_little_lemon.png';
import traileaseMockupBackpack from '../../assets/trailease_mockup_backpack.png';
import traileaseMockupProfile from '../../assets/trailease_mockup_profile.png';
import traileaseMockupCollections from '../../assets/trailease_mockup_collections.png';

interface TraileasePageProps {
  onClose: () => void;
}

export const TraileasePage: React.FC<TraileasePageProps> = ({ onClose }) => {
  // Scroll to top when page is mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="trailease-page-container">
      {/* Back Button */}
      <button className="back-button" onClick={onClose} aria-label="Go back to portfolio">
        <span className="back-arrow">←</span>
        <span className="back-text">BACK TO WORK</span>
      </button>

      {/* Hero Section */}
      <section className="trailease-hero-section">
        <div className="trailease-hero-header">
          <h1 className="trailease-title">TRAILEASE</h1>
          <div className="trailease-meta">
            <span className="meta-label">Year</span>
            <span className="meta-value">2024</span>
          </div>
        </div>

        {/* Mockup Card */}
        <div className="trailease-mockup-card">
          <div className="mockup-image-wrapper">
            <img 
              src={traileaseImg} 
              alt="Trailease Laptop Mockup" 
              className="mockup-image"
            />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="trailease-overview-section">
        <div className="overview-left">
          <span className="section-dot-title">• OVERVIEW</span>
          <p className="overview-text">
            TrailEase is a modern travel gear e-commerce platform designed to help travelers and outdoor
            enthusiasts discover high-quality backpacks, camping equipment, and travel accessories
            through a clean, intuitive shopping experience.
          </p>
        </div>
        <div className="overview-right">
          <div className="meta-info-item">
            <span className="meta-info-label">INDUSTRY</span>
            <span className="meta-info-value">E-commerce</span>
          </div>
          <div className="meta-info-item">
            <span className="meta-info-label">SERVICE</span>
            <span className="meta-info-value">Responsive UI • User Research • User Flow</span>
          </div>
          <div className="meta-info-item">
            <span className="meta-info-label">DURATION</span>
            <span className="meta-info-value">3 Months</span>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="trailease-problem-solution-section">
        <div className="prob-sol-row">
          <div className="prob-sol-col-left">
            <span className="section-dot-title">• PROBLEM</span>
          </div>
          <div className="prob-sol-col-right">
            <p className="prob-sol-text">
              Modern travelers, especially digital nomads, suffer from "app fatigue"—juggling fragmented
              tools for accommodation, workspace finding, and gear management. This disconnect creates
              cognitive load and uncertainty during the journey, leading to a loss of focus on the travel
              experience itself.
            </p>
          </div>
        </div>
        <div className="prob-sol-row">
          <div className="prob-sol-col-left">
            <span className="section-dot-title">• SOLUTION</span>
          </div>
          <div className="prob-sol-col-right">
            <p className="prob-sol-text">
              Trailease simplifies the nomadic journey through a "purposeful pixel" philosophy. By unifying
              gear marketplaces with destination booking and travel journaling, we created a minimalist,
              high-utility environment. Our modular design system ensures that complex data remains
              accessible, allowing nomads to plan, execute, and document their trips with zero friction.
            </p>
          </div>
        </div>
      </section>

      {/* UI Design Section */}
      <section className="trailease-ui-design-section">
        <div className="ui-design-header">
          <span className="section-dot-title">• UI DESIGN</span>
        </div>

        <div className="ui-design-grid-top">
          {/* Backpack Product Page Mockup Card */}
          <div className="ui-mockup-card image-mockup">
            <img src={traileaseMockupBackpack} alt="Backpack Product Details UI Design" className="mockup-img-full" />
          </div>

          {/* Profile & Order History Mockup Card */}
          <div className="ui-mockup-card image-mockup">
            <img src={traileaseMockupProfile} alt="User Profile UI Design" className="mockup-img-full" />
          </div>
        </div>

        <div className="ui-design-grid-bottom">
          {/* Explore Collections full-width mockup */}
          <div className="ui-mockup-card image-mockup-full">
            <img src={traileaseMockupCollections} alt="Explore Collections UI Design" className="mockup-img-full" />
          </div>
        </div>
      </section>

      {/* More Projects Section */}
      <section className="trailease-more-projects-section">
        <span className="more-projects-subtitle">PROJECTS</span>
        <h2 className="more-projects-title">CHECK OUT SOME MORE</h2>
        
        <div className="more-projects-grid">
          {/* Card 1: Bucketlist */}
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

          {/* Card 2: Little Lemon */}
          <a href="#/project/little-lemon" className="more-project-card" onClick={(e) => {
            e.preventDefault();
            window.location.hash = '#/project/little-lemon';
          }}>
            <div className="more-project-image-wrapper">
              <img src={littleLemonImg} alt="Little Lemon Project" />
            </div>
            <h3 className="more-project-card-title">Little Lemon</h3>
            <p className="more-project-card-tags">Mobile App • Prototyping</p>
          </a>
        </div>
      </section>

      {/* Footer Block */}
      <footer className="trailease-footer">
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
