import React from 'react';
import { SocialLinks } from '../ui/SocialLinks';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Main Heading */}
        <div className="hero-title-container">
          <h1 className="hero-title hero-title-muted">
            Hi, I'm Mahima
          </h1>
          <h1 className="hero-title">
            UI/UX Designer
          </h1>
        </div>

        {/* Bottom Section */}
        <div className="hero-bottom">
          <p className="hero-statement hero-statement-right">
            I believe design is not just about visuals, but
            <br />
            about solving real-world user challenges
            <br />
            where Every pixel have a purpose.
          </p>
        </div>

        {/* Social links specific to the Hero Section */}
        <SocialLinks />
      </div>
    </section>
  );
};
