import React, { useEffect } from 'react';
import './BucketlistPage.css';
import spacetechHeroMockup from '../../assets/spacetech_hero_mockup.png';
import spacetechTabletMockup from '../../assets/spacetech_tablet_mockup.png';
import spacetechLogoGrid from '../../assets/spacetech_logo_grid_2x.png';
import spacetechSymbolBreakdown from '../../assets/spacetech_symbol_breakdown.png';
import spacetechLogoVariations from '../../assets/spacetech_logo_variations.png';
import spacetechBrandMockups from '../../assets/spacetech_brand_mockups.png';
import spacetechHomepageScreen from '../../assets/spacetech_homepage_screen.png';
import spacetechServicesScreen from '../../assets/spacetech_services_screen.png';
import traileaseImg from '../../assets/trailease_hero_desk.png';
import micronetMailImg from '../../assets/project_micronet_mail.png';

interface BucketlistPageProps {
  onClose: () => void;
}

export const BucketlistPage: React.FC<BucketlistPageProps> = ({ onClose }) => {
  // Scroll to top when page is mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const navigateTo = (hash: string) => {
    onClose();
    window.location.hash = hash;
  };

  return (
    <div className="spacetech-page-wrapper">
      {/* Top Portfolio Navigation Header matching design */}
      <header className="spacetech-nav-header">
        <div className="spacetech-nav-inner">
          <div className="nav-group-left">
            <button onClick={() => navigateTo('#home')} className="spacetech-nav-btn">
              HOME
            </button>
            <button onClick={() => navigateTo('#about')} className="spacetech-nav-btn">
              ABOUT
            </button>
          </div>

          <button onClick={() => navigateTo('#home')} className="spacetech-nav-brand">
            MAHIMA DHOTE
          </button>

          <div className="nav-group-right">
            <button onClick={() => navigateTo('#work')} className="spacetech-nav-btn">
              WORK
            </button>
            <button onClick={() => navigateTo('#contact')} className="spacetech-nav-btn">
              CONTACT
            </button>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="spacetech-main-content">
        {/* Back Button */}
        <div className="spacetech-back-bar">
          <button className="back-button" onClick={onClose} aria-label="Go back to portfolio">
            <span className="back-arrow">←</span>
            <span className="back-text">BACK TO WORK</span>
          </button>
        </div>

        {/* ================= SECTION 01: ABOUT ================= */}
        <section className="spacetech-doc-section section-01" id="about-section">
          {/* Section Index Badge */}
          <div className="section-index-badge">
            <span className="index-number">01</span>
            <span className="index-label">About</span>
          </div>

          {/* Titles */}
          <div className="spacetech-hero-headings">
            <h1 className="spacetech-hero-title">SpaceTech Analytics</h1>
            <h2 className="spacetech-hero-subtitle">
              Transforming Geospatial Data into Intelligent Decisions.
            </h2>
          </div>

          {/* Hero Showcase Mockup */}
          <div className="hero-showcase-container">
            <div className="hero-showcase-frame">
              <img 
                src={spacetechHeroMockup} 
                alt="SpaceTech Analytics - Transforming Geospatial Data into Intelligent Decisions Laptop Mockup" 
                className="hero-showcase-image"
              />
            </div>
          </div>

          {/* Description and Metadata below hero */}
          <div className="hero-bottom-info">
            <p className="hero-intro-text">
              A modern digital experience designed for a geospatial technology company, presenting its satellite imagery, mapping, analytics, and specialized GIS solutions through a clear and credible web experience.
            </p>

            <div className="hero-specs-list">
              <div className="spec-row">
                <span className="spec-label">Role:</span>
                <span className="spec-value">UI/UX Designer · Brand Designer</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Tools:</span>
                <span className="spec-value">Figma</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Type:</span>
                <span className="spec-value">Corporate Website · Branding · Responsive Design</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 02: PROBLEM -> SOLUTION ================= */}
        <section className="spacetech-doc-section section-02" id="problem-solution-section">
          <div className="section-index-badge">
            <span className="index-number">02</span>
            <span className="index-label">Problem → Solution</span>
          </div>

          <h2 className="section-02-headline">
            Complex Geospatial Technology, Made Easier to Understand
          </h2>

          <div className="problem-solution-cards-grid">
            {/* Left Card: Problem */}
            <div className="ps-card problem-card">
              <h3 className="ps-card-title">Problem</h3>
              <p className="ps-card-text">
                Geospatial and satellite-data solutions can be technically complex, making it difficult for visitors to quickly understand a company's capabilities, services, and value.
              </p>
            </div>

            {/* Right Card: Solution */}
            <div className="ps-card solution-card">
              <h3 className="ps-card-title">Solution</h3>
              <p className="ps-card-text">
                I designed a clean, structured website that translates complex geospatial offerings into clear content, visual storytelling, and easy-to-navigate service sections—helping visitors understand the technology without being overwhelmed by it.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 03: BRAND IDENTITY ================= */}
        <section className="spacetech-doc-section section-03" id="brand-identity-section">
          <div className="section-index-badge">
            <span className="index-number">03</span>
            <span className="index-label">Brand Identity</span>
          </div>

          <div className="brand-identity-header">
            <h2 className="brand-identity-title">
              Building the SpaceTech Identity
            </h2>
            <p className="brand-identity-desc">
              The visual identity was created to communicate precision, technology, intelligence, and the connection between geospatial data and real-world decision-making.
            </p>
          </div>

          <div className="brand-identity-grid-layout">
            {/* 01. Logo Grid Construction */}
            <div className="brand-card brand-card-grid">
              <img 
                src={spacetechLogoGrid} 
                alt="SpaceTech Analytics - Logo Grid Construction System" 
                className="brand-card-img"
              />
            </div>

            {/* 02. Two Column Breakdown & Lockups */}
            <div className="brand-cards-row">
              <div className="brand-card brand-card-half">
                <img 
                  src={spacetechSymbolBreakdown} 
                  alt="SpaceTech Analytics - Geometric Symbol Formula & Construction" 
                  className="brand-card-img"
                />
              </div>

              <div className="brand-card brand-card-half">
                <img 
                  src={spacetechLogoVariations} 
                  alt="SpaceTech Analytics - Logo System Lockups & Variations" 
                  className="brand-card-img"
                />
              </div>
            </div>

            {/* 03. Brand Applications & Merch Mockups */}
            <div className="brand-card brand-card-mockups">
              <img 
                src={spacetechBrandMockups} 
                alt="SpaceTech Analytics - Brand Applications & Real-World Mockups" 
                className="brand-card-img"
              />
            </div>
          </div>
        </section>

        {/* ================= SECTION 04: DESIGN SYSTEM ================= */}
        <section className="spacetech-doc-section section-04" id="design-system-section">
          <div className="section-index-badge">
            <span className="index-number">04</span>
            <span className="index-label">Design System</span>
          </div>

          <div className="design-system-typography-box">
            <div className="ds-type-header-row">
              <span className="ds-giant-font-name">INTER</span>
              <div className="ds-font-scale-list">
                <div className="scale-item">72px — Display</div>
                <div className="scale-item">48px — Heading</div>
                <div className="scale-item">24px — Subheading</div>
                <div className="scale-item">16px — Body</div>
              </div>
            </div>

            <div className="ds-charset-display">
              <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
              <p>abcdefghijklmnopqrstuvwxyz</p>
              <p>0123456789</p>
              <p>!@#$%^&*()&#123;&#125;[]&lt;&gt;?</p>
            </div>
          </div>

          {/* 4 Swatches Color Palette */}
          <div className="color-swatches-grid">
            <div className="color-swatch-card swatch-fdfefe">
              <span className="swatch-code">FDFEFE</span>
            </div>
            <div className="color-swatch-card swatch-0050cb">
              <span className="swatch-code">0050CB</span>
            </div>
            <div className="color-swatch-card swatch-000000">
              <span className="swatch-code">000000</span>
            </div>
            <div className="color-swatch-card swatch-f4f7fb">
              <span className="swatch-code">F4F7FB</span>
            </div>
          </div>
        </section>

        {/* ================= PLATFORM SHOWCASE ================= */}
        <section className="spacetech-doc-section section-tablet-showcase" id="showcase-section">
          <div className="tablet-showcase-container">
            <div className="tablet-showcase-frame">
              <img 
                src={spacetechTabletMockup} 
                alt="SpaceTech Analytics - The Geospatial Suite Tablet Interface Mockup" 
                className="tablet-showcase-image"
              />
            </div>
          </div>
        </section>

        {/* ================= FULL WEB PLATFORM SHOWCASE ================= */}
        <section className="spacetech-doc-section section-web-showcase" id="web-showcase-section">
          <div className="spacetech-web-showcase-grid">
            <div className="spacetech-web-card">
              <img 
                src={spacetechHomepageScreen} 
                alt="SpaceTech Analytics - Complete Homepage Web Interface" 
                className="spacetech-web-img"
              />
            </div>
            <div className="spacetech-web-card">
              <img 
                src={spacetechServicesScreen} 
                alt="SpaceTech Analytics - Geospatial Services & Core Capabilities Web Interface" 
                className="spacetech-web-img"
              />
            </div>
          </div>
        </section>

        {/* ================= MORE PROJECTS SECTION ================= */}
        <section className="spacetech-more-projects-section">
          <span className="more-projects-subtitle">PROJECTS</span>
          <h2 className="more-projects-title">CHECK OUT SOME MORE</h2>
          
          <div className="more-projects-grid">
            {/* Card 1: Trailease */}
            <a 
              href="#/project/trailease" 
              className="more-project-card" 
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#/project/trailease';
              }}
            >
              <div className="more-project-image-wrapper">
                <img src={traileaseImg} alt="Trailease Project" />
              </div>
              <h3 className="more-project-card-title">Trailease</h3>
              <p className="more-project-card-tags">Responsive UI • E-commerce</p>
            </a>

            {/* Card 2: Micronet Mail */}
            <a 
              href="#/project/micronet-mail" 
              className="more-project-card" 
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#/project/micronet-mail';
              }}
            >
              <div className="more-project-image-wrapper">
                <img src={micronetMailImg} alt="Micronet Mail Project" />
              </div>
              <h3 className="more-project-card-title">Micronet Mail</h3>
              <p className="more-project-card-tags">Mobile App • UI/UX Design</p>
            </a>
          </div>
        </section>

      </main>

      {/* Footer Block */}
      <footer className="spacetech-page-footer">
        <span className="footer-logo">MAHIMA DHOTE</span>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/mahima-dhote-217532245" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          <a href="https://www.behance.net/mahidhote" target="_blank" rel="noopener noreferrer">BEHANCE</a>
          <a href="/Mahima_Dhote_Resume.pdf" target="_blank" rel="noopener noreferrer">RESUME</a>
        </div>
      </footer>
    </div>
  );
};

// Also export as SpaceTechPage for semantic clarity
export const SpaceTechPage = BucketlistPage;
