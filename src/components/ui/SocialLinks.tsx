import React from 'react';
import { socials } from '../../data/socials';
import './SocialLinks.css';

export const SocialLinks: React.FC = () => {
  return (
    <div className="social-links-container">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link-item"
          aria-label={social.name}
        >
          <span className="social-label">{social.label}</span>
        </a>
      ))}
    </div>
  );
};
