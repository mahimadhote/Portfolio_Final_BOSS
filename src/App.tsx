import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Contact } from './components/sections/Contact';
import { TraileasePage } from './components/pages/TraileasePage';
import { MicronetMailPage } from './components/pages/MicronetMailPage';
import { BucketlistPage } from './components/pages/BucketlistPage';
import { Preloader } from './components/layout/Preloader';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [currentProject, setCurrentProject] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  // Manage body class for scroll lock
  useEffect(() => {
    if (!isLoaded) {
      document.body.classList.add('preloader-active');
    } else {
      document.body.classList.remove('preloader-active');
    }
    return () => {
      document.body.classList.remove('preloader-active');
    };
  }, [isLoaded]);

  // Synchronize Lenis with loaded state
  useEffect(() => {
    if (isLoaded) {
      lenisRef.current?.start();
    } else {
      lenisRef.current?.stop();
    }
  }, [isLoaded]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/project/')) {
        const projectId = hash.replace('#/project/', '');
        setCurrentProject(projectId);
      } else {
        setCurrentProject(null);
      }
    };

    // Listen to hash changes
    window.addEventListener('hashchange', handleHashChange);
    // Call handler immediately on load to capture initial hash
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    // Initially stop scroll if still loading
    if (!isLoaded) {
      lenis.stop();
    }

    // Sync ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);

    gsap.ticker.lagSmoothing(0);

    // RAF loop
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Intercept anchor clicks
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      if (link) {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#') && !href.startsWith('#/project/')) {
          if (href === '#') return;
          const targetElement = document.querySelector(href) as HTMLElement | null;
          if (targetElement) {
            e.preventDefault();
            lenis.scrollTo(targetElement, { offset: 0, duration: 1.2 });
            window.history.pushState(null, '', href);
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Hash Scroll Handler
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash && !hash.startsWith('#/project/')) {
        const targetElement = document.querySelector(hash) as HTMLElement | null;
        if (targetElement) {
          setTimeout(() => {
            lenis.scrollTo(targetElement, { offset: 0, duration: 1.2 });
          }, 60);
        }
      } else if (hash.startsWith('#/project/')) {
        lenis.scrollTo(0, { immediate: true });
      }
    };

    window.addEventListener('hashchange', handleHashScroll);
    if (window.location.hash) {
      handleHashScroll();
    }

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(tickerCallback);
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('hashchange', handleHashScroll);
    };
  }, []);

  const handleCloseProject = () => {
    // Navigate back to the work section of the home page
    window.location.hash = '#work';
  };

  // If viewing the Trailease project, render its dedicated page
  if (currentProject === 'trailease') {
    return <TraileasePage onClose={handleCloseProject} />;
  }

  // If viewing the Micronet Mail project, render its dedicated page
  if (currentProject === 'micronet-mail' || currentProject === 'little-lemon') {
    return <MicronetMailPage onClose={handleCloseProject} />;
  }

  // If viewing the SpaceTech Analytics / Bucketlist project, render its dedicated page
  if (currentProject === 'bucketlist' || currentProject === 'spacetech' || currentProject === 'spacetech-analytics') {
    return <BucketlistPage onClose={handleCloseProject} />;
  }

  return (
    <div className={`portfolio-app ${isLoaded ? 'is-loaded' : 'is-loading'}`}>
      {/* Preloading Animation */}
      {showPreloader && (
        <Preloader 
          onComplete={() => {
            setIsLoaded(true);
            // Clean up preloader from DOM after transition completes (1.2s exit slide + 0.6s buffer)
            setTimeout(() => {
              setShowPreloader(false);
            }, 1800);
          }} 
        />
      )}

      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Landing Section */}
        <Hero />

        {/* Dynamic Project Pages */}
        <Projects />

        {/* Skills Section */}
        <Skills />

        {/* About Section */}
        <About />

        {/* Contact Section & Footer */}
        <Contact />
      </main>
    </div>
  );
};

export default App;
