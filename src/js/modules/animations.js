/**
 * Animations - Intersection Observer für Fade-In Effekte
 * Performance-optimiert mit requestIdleCallback
 */

(function() {
  'use strict';

  const ANIMATION_SELECTOR = '[data-animate]';
  const ANIMATION_CLASS = 'is-visible';
  
  // Konfiguration für Intersection Observer
  const OBSERVER_CONFIG = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  /**
   * Behandelt das Intersect-Event
   */
  function handleIntersect(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Verzögere Animation für natürlichen Effekt
        const delay = entry.target.dataset.animateDelay || 0;
        
        setTimeout(() => {
          entry.target.classList.add(ANIMATION_CLASS);
          entry.target.style.willChange = 'auto';
        }, parseInt(delay));
        
        // Stoppe Beobachtung nach Animation
        observer.unobserve(entry.target);
      }
    });
  }

  /**
   * Initialisiert den Intersection Observer
   */
  function initObserver() {
    // Prüfe Browser-Support
    if (!('IntersectionObserver' in window)) {
      // Fallback: Zeige alle Elemente sofort
      document.querySelectorAll(ANIMATION_SELECTOR).forEach(el => {
        el.classList.add(ANIMATION_CLASS);
      });
      return;
    }

    const observer = new IntersectionObserver(handleIntersect, OBSERVER_CONFIG);
    
    // Beobachte alle animierbaren Elemente
    document.querySelectorAll(ANIMATION_SELECTOR).forEach(el => {
      // Setze will-change für Performance
      el.style.willChange = 'opacity, transform';
      observer.observe(el);
    });
  }

  /**
   * Parallax-Effekt für Hero-Bereich (optional, performance-beachtet)
   */
  function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (!parallaxElements.length) return;

    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.5;
        const yPos = scrollY * speed;
        el.style.transform = `translate3d(0, ${yPos}px, 0)`;
      });
      
      ticking = false;
    }

    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  /**
   * Counter-Animation für Statistiken
   */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const end = parseInt(target.dataset.counter);
          const duration = parseInt(target.dataset.duration) || 2000;
          const start = 0;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing-Funktion (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (end - start) * easeOut);
            
            target.textContent = current.toLocaleString('de-DE');
            
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          }

          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  /**
   * Haupt-Initialisierung
   */
  function init() {
    // Nutze requestIdleCallback für nicht-kritische Animationen
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        initObserver();
        initParallax();
        initCounters();
      });
    } else {
      initObserver();
      initParallax();
      initCounters();
    }
  }

  // Öffentliche API
  window.Animations = {
    init,
    initObserver,
    initParallax,
    initCounters
  };

  // Auto-Init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
