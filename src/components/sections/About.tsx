import React, { useEffect, useRef, useState } from 'react';
import './About.css';
import avatarImg from '../../assets/about_avatar.png';

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Stop observing once the animation has triggered
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -5% 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="about-grid container">
        {/* Left Column: Description & Subtitle */}
        <div className={`about-content ${isVisible ? 'animate-in' : ''}`}>
          <span className="about-subtitle">• ABOUT ME</span>
          <h2 className="about-statement">
            I’m a UI/UX Designer dedicated to building moments that empower users while making technology feel approachable and human. I blend logic with creativity to turn messy, complex ideas into elegant, high-fidelity interfaces. Always guided by curiosity, I focus on creating accessible, research-backed products that leave a lasting impression.
          </h2>
        </div>

        {/* Right Column: 3D Avatar Image */}
        <div className={`about-image-wrapper ${isVisible ? 'animate-in' : ''}`}>
          <img 
            src={avatarImg} 
            alt="Mahima Dhote 3D Avatar" 
            className="about-avatar"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
