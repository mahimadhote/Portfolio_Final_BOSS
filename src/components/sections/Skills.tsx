import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';

export const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -5% 0px',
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

  const row1Skills = [
    'Typography',
    'Information Architecture',
    'Analytical Mapping',
    'Interaction Design',
  ];

  const row2Skills = [
    'Prototyping',
    'Logo Design',
    'User Flow Mapping',
    'Design Thinking',
  ];

  // Repeat items to ensure a wide continuous flow before duplicating for seamless infinite loop
  const row1Repeated = [...row1Skills, ...row1Skills, ...row1Skills, ...row1Skills];
  const row2Repeated = [...row2Skills, ...row2Skills, ...row2Skills, ...row2Skills];

  return (
    <section id="skills" ref={sectionRef} className="skills-section">
      <div className="container">
        {/* Top left section tag */}
        <div className={`skills-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="skills-subtitle">• SKILLS</span>
        </div>
      </div>

      <div className={`skills-marquee-container ${isVisible ? 'animate-in' : ''}`}>
        {/* Row 1: Moves Left */}
        <div className="skills-marquee-row left">
          <div className="skills-marquee-track">
            <div className="skills-marquee-group">
              {row1Repeated.map((skill, idx) => (
                <span key={`r1-a-${idx}`} className="skills-item">
                  <span className="skills-text">{skill}</span>
                  <span className="skills-item-dot">•</span>
                </span>
              ))}
            </div>
            <div className="skills-marquee-group" aria-hidden="true">
              {row1Repeated.map((skill, idx) => (
                <span key={`r1-b-${idx}`} className="skills-item">
                  <span className="skills-text">{skill}</span>
                  <span className="skills-item-dot">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Moves Right */}
        <div className="skills-marquee-row right">
          <div className="skills-marquee-track">
            <div className="skills-marquee-group">
              {row2Repeated.map((skill, idx) => (
                <span key={`r2-a-${idx}`} className="skills-item">
                  <span className="skills-text">{skill}</span>
                  <span className="skills-item-dot">•</span>
                </span>
              ))}
            </div>
            <div className="skills-marquee-group" aria-hidden="true">
              {row2Repeated.map((skill, idx) => (
                <span key={`r2-b-${idx}`} className="skills-item">
                  <span className="skills-text">{skill}</span>
                  <span className="skills-item-dot">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
