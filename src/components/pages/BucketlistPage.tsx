import React, { useEffect } from 'react';
import './BucketlistPage.css';
import traileaseImg from '../../assets/project_trailease.jpg';
import bucketlistImg from '../../assets/project_bucketlist.png';
import littleLemonImg from '../../assets/project_little_lemon.png';
import bucketlistMockup1 from '../../assets/Frame 1984080401.png';
import bucketlistMockup2 from '../../assets/Frame 1984080402.png';
import bucketlistMockup3 from '../../assets/Slide 4_3 - 1.png';

interface BucketlistPageProps {
  onClose: () => void;
}

export const BucketlistPage: React.FC<BucketlistPageProps> = ({ onClose }) => {
  // Scroll to top when page is mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bucketlist-page-container">
      {/* Back Button */}
      <button className="back-button" onClick={onClose} aria-label="Go back to portfolio">
        <span className="back-arrow">←</span>
        <span className="back-text">BACK TO WORK</span>
      </button>

      {/* Hero Section */}
      <section className="bucketlist-hero-section">
        <div className="bucketlist-hero-header">
          <h1 className="bucketlist-title">BUCKETLIST</h1>
          <div className="bucketlist-meta">
            <span className="meta-label">Year</span>
            <span className="meta-value">2024</span>
          </div>
        </div>

        {/* Mockup Card */}
        <div className="bucketlist-mockup-card">
          <div className="mockup-image-wrapper">
            <img 
              src={bucketlistImg} 
              alt="Bucketlist App Mockups Preview" 
              className="mockup-image"
            />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="bucketlist-overview-section">
        <div className="overview-left">
          <span className="section-dot-title">• OVERVIEW</span>
          <p className="overview-text">
            Bucketlist is an adventure-tracking ecosystem designed specifically for digital nomads. It bridges the gap between structured productivity and spontaneous outdoor exploration. Users can plan expeditions, track their progress in real-time, and share curated routes within a disciplined, high-fidelity digital environment.
          </p>
        </div>
        <div className="overview-right">
          <div className="meta-info-item">
            <span className="meta-info-label">INDUSTRY</span>
            <span className="meta-info-value">Outdoor Tech</span>
          </div>
          <div className="meta-info-item">
            <span className="meta-info-label">SERVICE</span>
            <span className="meta-info-value">UI/UX Design • Product Strategy</span>
          </div>
          <div className="meta-info-item">
            <span className="meta-info-label">DURATION</span>
            <span className="meta-info-value">4 Months</span>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="bucketlist-problem-solution-section">
        <div className="prob-sol-row">
          <div className="prob-sol-col-left">
            <span className="section-dot-title">• PROBLEM</span>
          </div>
          <div className="prob-sol-col-right">
            <p className="prob-sol-text">
              Traditional adventure apps often prioritize social vanity over utility. For professionals working remotely, existing tools lacked the technical precision needed to balance tight work schedules with off-grid survival tracking. There was no "single source of truth" for the hybrid nomad lifestyle.
            </p>
          </div>
        </div>
        <div className="prob-sol-row">
          <div className="prob-sol-col-left">
            <span className="section-dot-title">• SOLUTION</span>
          </div>
          <div className="prob-sol-col-right">
            <p className="prob-sol-text">
              We built a high-performance ecosystem with offline-first capabilities. The UI focuses on "Information at a Glance"—minimizing cognitive load during physical activity while providing deep data analysis for post-trip reflection. Every pixel was placed with the intention of reducing friction between the user and their environment.
            </p>
          </div>
        </div>
      </section>

      {/* UI Design Section */}
      <section className="bucketlist-ui-design-section">
        <div className="ui-design-header">
          <span className="section-dot-title">• UI DESIGN</span>
        </div>

        <div className="ui-design-grid-top">
          {/* Mockup Card 1 */}
          <div className="ui-mockup-card image-mockup">
            <img src={bucketlistMockup1} alt="Bucketlist Dashboard UI Design" className="mockup-img-full" />
          </div>

          {/* Mockup Card 2 */}
          <div className="ui-mockup-card image-mockup">
            <img src={bucketlistMockup2} alt="Bucketlist Elevation and Map Tracking UI Design" className="mockup-img-full" />
          </div>
        </div>

        <div className="ui-design-grid-bottom">
          {/* Mockup Card 3 */}
          <div className="ui-mockup-card image-mockup-full">
            <img src={bucketlistMockup3} alt="Bucketlist User Registration, Community Feed, and Complete UI Design Mockups" className="mockup-img-full" />
          </div>
        </div>
      </section>

      {/* More Projects Section */}
      <section className="bucketlist-more-projects-section">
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
            <p className="more-project-card-tags">UX RESEARCH / MOBILE DESIGN</p>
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
            <p className="more-project-card-tags">REBRANDING / UI DESIGN</p>
          </a>
        </div>
      </section>

      {/* Footer Block */}
      <footer className="bucketlist-footer">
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
