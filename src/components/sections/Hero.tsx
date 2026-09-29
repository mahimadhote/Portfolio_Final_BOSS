import React from 'react';
import { SocialLinks } from '../ui/SocialLinks';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Top/Main Title Block */}
        <div className="hero-header-block">
          <div className="hero-intro">
            Hi, I’m Mahima
          </div>
          <h1 className="hero-title">
            UI/UX DESIGNER
          </h1>
        </div>

        {/* Right-aligned Statement */}
        <div className="hero-statement-container">
          <p className="hero-statement">
            I believe design is not just about visuals, but<br />
            about solving real-world user challenges<br />
            where Every pixel have a purpose.
          </p>
        </div>

        {/* Bottom Section: Skills Pills & Social Links */}
        <div className="hero-bottom-bar">
          <div className="hero-pills">
            <span className="hero-pill">Web Designer</span>
            <span className="hero-pill">Branding</span>
            <span className="hero-pill">Graphic Designer</span>
            <span className="hero-pill">Figma</span>
          </div>

          <SocialLinks />
        </div>
      </div>
    </section>
  );
};

