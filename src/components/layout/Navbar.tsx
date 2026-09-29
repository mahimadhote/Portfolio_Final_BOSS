import React, { useState } from 'react';
import { navItems } from '../../data/navigation';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Left Logo */}
        <a href="#home" className="logo" onClick={handleLinkClick}>
          Mahima Dhote
        </a>

        {/* Right Links - Desktop */}
        <nav className="nav-links">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className={`nav-item ${item.isExternal ? 'nav-item-resume' : ''}`}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          className={`mobile-menu-toggle ${isOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`mobile-nav-overlay ${isOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          <a href="#home" className="mobile-nav-item" onClick={handleLinkClick}>Home</a>
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className={`mobile-nav-item ${item.isExternal ? 'mobile-nav-resume' : ''}`} 
              onClick={handleLinkClick}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
