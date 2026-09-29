import React, { useEffect, useState } from 'react';
import './Preloader.css';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    
    // Controlled interval to simulate loading progress with a luxury agency feel
    const interval = setInterval(() => {
      const remaining = 100 - currentProgress;
      let increment = 1;
      
      if (remaining > 80) {
        // Fast start
        increment = Math.floor(Math.random() * 6) + 4;
      } else if (remaining > 35) {
        // Moderate mid stretch
        increment = Math.floor(Math.random() * 4) + 2;
      } else if (remaining > 10) {
        // Slower buildup for tension
        increment = Math.floor(Math.random() * 2) + 1;
      } else {
        // Final slow crawl
        increment = 1;
      }

      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress === 100) {
        clearInterval(interval);
        // Pause briefly at 100% to let user register completion
        setTimeout(() => {
          setIsExiting(true);
          onComplete();
        }, 500);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`preloader-wrapper ${isExiting ? 'exit-slide' : ''}`}>
      {/* Center Animated SVG */}
      <div className="preloader-center-svg">
        <svg className="preloader-svg" viewBox="0 0 100 100">
          <g className="svg-group">
            <ellipse cx="50" cy="50" rx="40" ry="12" className="svg-ellipse ellipse-1" />
            <ellipse cx="50" cy="50" rx="40" ry="12" className="svg-ellipse ellipse-2" />
            <ellipse cx="50" cy="50" rx="40" ry="12" className="svg-ellipse ellipse-3" />
            <ellipse cx="50" cy="50" rx="40" ry="12" className="svg-ellipse ellipse-4" />
          </g>
          <circle cx="50" cy="50" r="3" className="svg-center-dot" />
        </svg>
      </div>

      <div className="preloader-content">
        <span className="preloader-tag">Portfolio Experience</span>
        
        <div className="preloader-number-container">
          <span className="preloader-number">{progress}</span>
          <span className="preloader-percent">%</span>
        </div>

        <div className="preloader-progress-bar-container">
          <div 
            className="preloader-progress-bar" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
