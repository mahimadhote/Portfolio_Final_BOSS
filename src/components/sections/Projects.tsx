import React from 'react';
import { projects } from '../../data/projects';
import './Projects.css';

export const Projects: React.FC = () => {
  return (
    <section id="work" className="work-section">
      <div className="container">
        {/* Section Header */}
        <div className="work-header">
          <span className="work-subtitle">• PROJECT</span>
          <h2 className="work-title">FEATURED WORKS</h2>
        </div>

        {/* Dynamic Project Grid */}
        <div className="work-grid">
          {projects.map((project, index) => {
            const isFullWidth = index % 3 === 2; // Every 3rd project is full-width
            
            return (
              <div 
                key={project.id} 
                className={`project-card ${isFullWidth ? 'project-card-full' : ''}`}
              >
                {/* Image Frame with hover colors animation */}
                <div className="project-card-image-wrapper">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="project-card-image"
                    loading="lazy"
                  />
                </div>

                {/* Card Details */}
                <div className="project-card-content">
                  <h3 className="project-card-title">{project.title}</h3>
                  
                  <div className="project-card-meta">
                    {/* Tags list */}
                    <div className="project-card-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="project-card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* View Link */}
                    <a href={project.link} className="project-card-link">
                      <span>{project.linkLabel}</span>
                      <span className="arrow">➔</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="work-actions">
          <a href="#work" className="btn-view-all">
            VIEW ALL PROJECTS
          </a>
        </div>
      </div>
    </section>
  );
};
