import React, { useEffect } from 'react';
import './MicronetMailPage.css';
import micronetHeroMockup from '../../assets/micronet_hero_mockup.png';
import micronetUserflow from '../../assets/micronet_userflow_diagram.png';
import micronetScreensMockup from '../../assets/micronet_screens_mockup_2x.png';
import micronetDetailSearchMockup from '../../assets/micronet_detail_search_mockup.png';
import traileaseImg from '../../assets/trailease_hero_desk.png';
import spacetechImg from '../../assets/project_spacetech.png';

interface MicronetMailPageProps {
  onClose: () => void;
}

export const MicronetMailPage: React.FC<MicronetMailPageProps> = ({ onClose }) => {
  // Scroll to top when mounted
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const navigateTo = (hash: string) => {
    onClose();
    window.location.hash = hash;
  };

  return (
    <div className="micronet-page-wrapper">
      {/* Top Portfolio Navigation Header matching design */}
      <header className="micronet-nav-header">
        <div className="micronet-nav-inner">
          <div className="nav-group-left">
            <button onClick={() => navigateTo('#home')} className="micronet-nav-btn">
              HOME
            </button>
            <button onClick={() => navigateTo('#about')} className="micronet-nav-btn">
              ABOUT
            </button>
          </div>

          <button onClick={() => navigateTo('#home')} className="micronet-nav-brand">
            MAHIMA DHOTE
          </button>

          <div className="nav-group-right">
            <button onClick={() => navigateTo('#work')} className="micronet-nav-btn">
              WORK
            </button>
            <button onClick={() => navigateTo('#contact')} className="micronet-nav-btn">
              CONTACT
            </button>
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="micronet-main-content">
        
        {/* ================= SECTION 01: ABOUT ================= */}
        <section className="micronet-doc-section section-01" id="about-section">
          {/* Section Index Badge */}
          <div className="section-index-badge">
            <span className="index-number">01</span>
            <span className="index-label">About</span>
          </div>

          {/* Titles */}
          <div className="micronet-hero-headings">
            <h1 className="micronet-hero-title">Micronet Mail</h1>
            <h2 className="micronet-hero-subtitle">Work communication, simplified.</h2>
          </div>

          {/* Hero Showcase Mockup */}
          <div className="hero-showcase-container">
            <div className="hero-showcase-frame">
              <img 
                src={micronetHeroMockup} 
                alt="Micronet Mail - Mobile Email and Workspace Communication App Mockups" 
                className="hero-showcase-image"
              />
            </div>
          </div>

          {/* Description and Metadata below hero */}
          <div className="hero-bottom-info">
            <p className="hero-intro-text">
              Micronet Mail is a mobile email and workplace communication app designed to bring emails, meetings, calendar, and everyday communication into one streamlined experience.
            </p>

            <div className="hero-specs-list">
              <div className="spec-row">
                <span className="spec-label">Role:</span>
                <span className="spec-value">UI/UX Designer</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Platform:</span>
                <span className="spec-value">Mobile App</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Tools:</span>
                <span className="spec-value">Figma</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Focus:</span>
                <span className="spec-value">Email · Productivity · Communication</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 02: PROBLEM -> SOLUTION ================= */}
        <section className="micronet-doc-section section-02" id="problem-solution-section">
          <div className="section-index-badge">
            <span className="index-number">02</span>
            <span className="index-label">Problem → Solution</span>
          </div>

          <h2 className="section-02-headline">
            Too many tools. One connected workspace.
          </h2>

          <div className="problem-solution-cards-grid">
            {/* Left Card: Problem */}
            <div className="ps-card problem-card">
              <h3 className="ps-card-title">Problem</h3>
              <p className="ps-card-text">
                Workplace communication often becomes fragmented across email, calendars, meetings, and different productivity tools, making everyday tasks harder to manage.
              </p>
            </div>

            {/* Right Card: Solution */}
            <div className="ps-card solution-card">
              <h3 className="ps-card-title">Solution</h3>
              <p className="ps-card-text">
                Micronet Mail brings essential communication tools into one familiar mobile experience, helping users manage emails, meetings, schedules, and conversations with fewer interruptions.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 03: UX PROCESS ================= */}
        <section className="micronet-doc-section section-03" id="ux-process-section">
          <div className="section-index-badge">
            <span className="index-number">03</span>
            <span className="index-label">UX Process</span>
          </div>

          <p className="ux-process-breadcrumbs">
            Research <span className="arrow-sep">→</span> User Flow <span className="arrow-sep">→</span> Wireframes <span className="arrow-sep">→</span> UI Design <span className="arrow-sep">→</span> Prototype
          </p>

          <div className="userflow-stage-canvas">
            <img 
              src={micronetUserflow} 
              alt="Micronet Mail UX Process User Flow Diagram: Login Flow, Sign-Up Flow, Communicate, Plan, Manage" 
              className="userflow-full-image"
            />
          </div>
        </section>

        {/* ================= SECTION 04: DESIGN SYSTEM ================= */}
        <section className="micronet-doc-section section-04" id="design-system-section">
          <div className="section-index-badge">
            <span className="index-number">04</span>
            <span className="index-label">Design System</span>
          </div>

          <div className="design-system-typography-box micronet-typography-box">
            <div className="ds-type-header-row">
              <span className="ds-giant-font-name">INTER</span>
              <div className="ds-font-scale-list">
                <div className="scale-item">28px — Display</div>
                <div className="scale-item">22px — Heading</div>
                <div className="scale-item">16px — Subheading</div>
                <div className="scale-item">14px — Body</div>
              </div>
            </div>

            <div className="ds-charset-display">
              <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
              <p>abcdefghijklmnopqrstuvwxyz</p>
              <p>0123456789</p>
              <p>!@#$%^&*()&#123;&#125;[]&lt;&gt;?</p>
            </div>
          </div>

          {/* 2 Swatches Color Palette */}
          <div className="color-swatches-grid micronet-color-swatches-grid">
            <div className="color-swatch-card swatch-f8f9fa micronet-swatch micronet-swatch-f8f9fa">
              <span className="swatch-code">F8F9FA</span>
            </div>
            <div className="color-swatch-card swatch-005da7 micronet-swatch micronet-swatch-005da7">
              <span className="swatch-code">005DA7</span>
            </div>
          </div>
        </section>

        {/* ================= SECTION 05: CORE MOBILE EXPERIENCE ================= */}
        <section className="micronet-doc-section section-05" id="screens-showcase-section">
          <div className="section-index-badge">
            <span className="index-number">05</span>
            <span className="index-label">Visual Design</span>
          </div>

          <div className="screens-showcase-container">
            <div className="screens-showcase-frame">
              <img 
                src={micronetScreensMockup} 
                alt="Micronet Mail Mobile UI Screens: New Meeting, Inbox, and Calendar Schedule Views" 
                className="screens-showcase-image"
              />
            </div>
          </div>
        </section>

        {/* ================= SECTION 06: DETAIL & SEARCH EXPERIENCE ================= */}
        <section className="micronet-doc-section section-06" id="detail-search-showcase-section">
          <div className="screens-showcase-container">
            <div className="screens-showcase-frame">
              <img 
                src={micronetDetailSearchMockup} 
                alt="Micronet Mail Mobile UI Screens: Email Conversation Detail and Workspace Search" 
                className="screens-showcase-image"
              />
            </div>
          </div>
        </section>

        {/* ================= MORE PROJECTS SECTION ================= */}
        <section className="micronet-more-projects-section">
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

            {/* Card 2: SpaceTech Analytics */}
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
          </div>
        </section>

      </main>

      {/* Footer Block */}
      <footer className="micronet-page-footer">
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
