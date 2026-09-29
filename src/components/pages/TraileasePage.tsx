import React, { useEffect, useState } from 'react';
import './TraileasePage.css';
import traileaseHeroDesk from '../../assets/trailease_hero_desk.png';
import traileaseLogo from '../../assets/trailease_logo.png';
import traileaseUserflow from '../../assets/trailease_userflow_ultra.png';
import traileaseMacbookProduct from '../../assets/trailease_macbook_product.png';
import traileaseSearchClean from '../../assets/trailease_search_clean.png';
import traileaseCartClean from '../../assets/trailease_cart_clean.png';
import traileaseFullHomepage from '../../assets/trailease_full_homepage.png';
import spacetechImg from '../../assets/project_spacetech.png';
import micronetMailImg from '../../assets/project_micronet_mail.png';

interface TraileasePageProps {
  onClose: () => void;
}

export const TraileasePage: React.FC<TraileasePageProps> = ({ onClose }) => {
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  // Scroll to top when page is mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Close zoom modal on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateTo = (hash: string) => {
    onClose();
    window.location.hash = hash;
  };

  return (
    <div className="trailease-page-wrapper">
      {/* Top Portfolio Navigation Header matching design */}
      <header className="trailease-nav-header">
        <div className="trailease-nav-inner">
          <div className="nav-group-left">
            <button onClick={() => navigateTo('#home')} className="trailease-nav-btn">
              HOME
            </button>
            <button onClick={() => navigateTo('#about')} className="trailease-nav-btn">
              ABOUT
            </button>
          </div>

          <button onClick={() => navigateTo('#home')} className="trailease-nav-brand">
            MAHIMA DHOTE
          </button>

          <div className="nav-group-right">
            <button onClick={() => navigateTo('#work')} className="trailease-nav-btn">
              WORK
            </button>
            <button onClick={() => navigateTo('#contact')} className="trailease-nav-btn">
              CONTACT
            </button>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="trailease-main-content">
        
        {/* ================= SECTION 01: ABOUT ================= */}
        <section className="trailease-doc-section section-01" id="about-section">
          {/* Header row: Left title and right logo */}
          <div className="section-01-top-row">
            <div className="section-01-heading-area">
              <div className="section-index-badge">
                <span className="index-number">01</span>
                <span className="index-label">About</span>
              </div>
              <h1 className="trailease-hero-title">TRAILEASE</h1>
              <h2 className="trailease-hero-subtitle">Travel Light. Adventure More.</h2>
            </div>

            <div className="section-01-brand-logo-wrap">
              <img 
                src={traileaseLogo} 
                alt="TrailEase Logo" 
                className="trailease-brand-logo"
              />
            </div>
          </div>

          {/* Hero Showcase */}
          <div className="hero-showcase-container">
            <div className="hero-showcase-frame">
              <img 
                src={traileaseHeroDesk} 
                alt="TrailEase Desktop, iPad and iPhone responsive workspace showcase" 
                className="hero-showcase-image"
              />
            </div>
          </div>

          {/* Text & Meta details below image */}
          <div className="hero-bottom-info">
            <p className="hero-intro-text">
              A modern e-commerce experience designed to help travelers discover, compare, and purchase travel essentials with ease.
            </p>

            <div className="hero-specs-list">
              <div className="spec-row">
                <span className="spec-label">Role:</span>
                <span className="spec-value">UI/UX Designer</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Tools:</span>
                <span className="spec-value">Figma</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Type:</span>
                <span className="spec-value">E-commerce · Responsive Web Design</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 02: PROBLEM -> SOLUTION ================= */}
        <section className="trailease-doc-section section-02">
          <div className="section-index-badge">
            <span className="index-number">02</span>
            <span className="index-label">Problem → Solution</span>
          </div>

          <h2 className="section-02-headline">
            From overwhelming choices to effortless discovery
          </h2>

          <div className="problem-solution-cards-grid trailease-ps-grid">
            {/* Left Card: Problem */}
            <div className="ps-card problem-card trailease-problem-card">
              <h3 className="ps-card-title">Problem</h3>
              <p className="ps-card-text">
                A modern e-commerce experience designed to help travelers discover, compare, and purchase travel essentials with ease.
              </p>
            </div>

            {/* Right Card: Solution */}
            <div className="ps-card solution-card trailease-solution-card">
              <h3 className="ps-card-title">Solution</h3>
              <p className="ps-card-text">
                TrailEase simplifies product discovery through clear categories, focused product pages, and a streamlined checkout experience.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 03: UX PROCESS ================= */}
        <section className="trailease-doc-section section-03">
          <div className="section-index-badge">
            <span className="index-number">03</span>
            <span className="index-label">UX Process</span>
          </div>

          <p className="ux-process-breadcrumbs">
            Research <span className="arrow-sep">→</span> User Flow <span className="arrow-sep">→</span> Wireframes <span className="arrow-sep">→</span> UI Design <span className="arrow-sep">→</span> Prototype
          </p>

          <div 
            className="wireframes-stage-canvas trailease-userflow-canvas"
            onClick={() => setIsZoomOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsZoomOpen(true); }}
            title="Click to view diagram in full high resolution"
          >
            <img 
              src={traileaseUserflow} 
              alt="TrailEase UX Process User Flow Diagram" 
              className="wireframes-full-image trailease-userflow-image"
            />
            <div className="diagram-zoom-indicator">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="11" y1="8" x2="11" y2="14"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
              </svg>
              <span>Click to view full size</span>
            </div>
          </div>
        </section>

        {/* ================= SECTION 04: DESIGN SYSTEM ================= */}
        <section className="trailease-doc-section section-04">
          <div className="section-index-badge">
            <span className="index-number">04</span>
            <span className="index-label">Design System</span>
          </div>

          <div className="design-system-typography-box trailease-typography-box">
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
          <div className="color-swatches-grid trailease-color-swatches-grid">
            <div className="color-swatch-card swatch-fbfbfa trailease-swatch trailease-swatch-fbfbfa">
              <span className="swatch-code">FBFBFA</span>
            </div>
            <div className="color-swatch-card swatch-3b4a34 trailease-swatch trailease-swatch-3b4a34">
              <span className="swatch-code">3B4A34</span>
            </div>
            <div className="color-swatch-card swatch-f4f3ee trailease-swatch trailease-swatch-f4f3ee">
              <span className="swatch-code">F4F3EE</span>
            </div>
            <div className="color-swatch-card swatch-f3f6f0 trailease-swatch trailease-swatch-f3f6f0">
              <span className="swatch-code">F3F6F0</span>
            </div>
          </div>
        </section>

        {/* ================= SECTION 05: LAPTOP PRODUCT SHOWCASE ================= */}
        <section className="trailease-doc-section section-05">
          <div className="macbook-showcase-container">
            <img 
              src={traileaseMacbookProduct} 
              alt="TrailEase Alpine Explorer 20L Weatherproof Daypack Laptop Mockup View" 
              className="macbook-showcase-img"
            />
          </div>
        </section>

        {/* ================= SECTION 06: SEARCH & CART SHOWCASE ================= */}
        <section className="trailease-doc-section section-06">
          <div className="search-cart-showcase-grid">
            <div className="search-cart-card">
              <img 
                src={traileaseSearchClean} 
                alt="TrailEase Search Results for Waterproof Backpack UI Experience" 
                className="search-cart-img"
              />
            </div>
            <div className="search-cart-card">
              <img 
                src={traileaseCartClean} 
                alt="TrailEase Expedition Cart and Instant Checkout Experience" 
                className="search-cart-img"
              />
            </div>
          </div>
        </section>

        {/* ================= SECTION 07: FULL HOMEPAGE SHOWCASE ================= */}
        <section className="trailease-doc-section section-07">
          <div className="full-homepage-showcase-container">
            <img 
              src={traileaseFullHomepage} 
              alt="TrailEase Complete Responsive E-Commerce Homepage Showcase" 
              className="full-homepage-img"
            />
          </div>
        </section>

        {/* ================= MORE PROJECTS SECTION ================= */}
        <section className="trailease-more-projects-section">
          <span className="more-projects-subtitle">PROJECTS</span>
          <h2 className="more-projects-title">CHECK OUT SOME MORE</h2>
          
          <div className="more-projects-grid">
            {/* Card 1: SpaceTech Analytics */}
            <a 
              href="#/project/spacetech-analytics" 
              className="more-project-card" 
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#/project/spacetech-analytics';
              }}
            >
              <div className="more-project-image-wrapper">
                <img src={spacetechImg} alt="SpaceTech Analytics Project" />
              </div>
              <h3 className="more-project-card-title">SpaceTech Analytics</h3>
              <p className="more-project-card-tags">Corporate Website • Branding</p>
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
      <footer className="trailease-page-footer">
        <span className="footer-logo">MAHIMA DHOTE</span>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/mahima-dhote-217532245" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          <a href="https://www.behance.net/mahidhote" target="_blank" rel="noopener noreferrer">BEHANCE</a>
          <a href="/Mahima_Dhote_Resume.pdf" target="_blank" rel="noopener noreferrer">RESUME</a>
        </div>
      </footer>

      {/* Lightbox / High-Resolution Zoom Modal */}
      {isZoomOpen && (
        <div 
          className="diagram-lightbox-backdrop" 
          onClick={() => setIsZoomOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="diagram-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="diagram-lightbox-close" 
              onClick={() => setIsZoomOpen(false)}
              aria-label="Close high-res view"
            >
              ✕
            </button>
            <div className="diagram-lightbox-scroll">
              <img 
                src={traileaseUserflow} 
                alt="TrailEase UX Process User Flow Diagram — High Resolution" 
                className="diagram-lightbox-img"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
