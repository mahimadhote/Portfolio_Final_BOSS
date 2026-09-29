import React from 'react';
import { socials } from '../../data/socials';
import './SocialLinks.css';

export const SocialLinks: React.FC = () => {
  return (
    <div className="hero-social-links">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-social-btn"
          aria-label={social.name}
        >
          <span className="hero-social-label">{social.label}</span>
        </a>
      ))}
    </div>
  );
};

