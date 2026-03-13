/**
 * Navigation - Mobile Menu & Scroll-Verhalten
 */

(function() {
  'use strict';

  const NAV_SELECTOR = '[data-nav]';
  const MOBILE_MENU_SELECTOR = '[data-mobile-menu]';
  const MENU_TOGGLE_SELECTOR = '[data-menu-toggle]';
  const HEADER_SELECTOR = '[data-header]';

  let isMenuOpen = false;

  /**
   * Öffnet das mobile Menü
   */
  function openMenu() {
    const menu = document.querySelector(MOBILE_MENU_SELECTOR);
    const toggle = document.querySelector(MENU_TOGGLE_SELECTOR);
    
    if (!menu || !toggle) return;

    isMenuOpen = true;
    menu.classList.remove('hidden');
    menu.classList.add('block');
    toggle.setAttribute('aria-expanded', 'true');
    
    // Fokus auf erstes Element
    const firstLink = menu.querySelector('a');
    if (firstLink) firstLink.focus();
    
    // Body scroll verhindern
    document.body.style.overflow = 'hidden';
  }

  /**
   * Schließt das mobile Menü
   */
  function closeMenu() {
    const menu = document.querySelector(MOBILE_MENU_SELECTOR);
    const toggle = document.querySelector(MENU_TOGGLE_SELECTOR);
    
    if (!menu || !toggle) return;

    isMenuOpen = false;
    menu.classList.add('hidden');
    menu.classList.remove('block');
    toggle.setAttribute('aria-expanded', 'false');
    
    // Body scroll erlauben
    document.body.style.overflow = '';
  }

  /**
   * Toggle mobile Menü
   */
  function toggleMenu() {
    if (isMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  /**
   * Header Scroll-Effekt (Hintergrund bei Scroll)
   */
  function handleScroll() {
    const header = document.querySelector(HEADER_SELECTOR);
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-md');
      header.classList.remove('bg-transparent');
    } else {
      header.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-md');
      header.classList.add('bg-transparent');
    }
  }

  /**
   * Schließt Menü bei Klick außerhalb
   */
  function handleClickOutside(e) {
    const menu = document.querySelector(MOBILE_MENU_SELECTOR);
    const toggle = document.querySelector(MENU_TOGGLE_SELECTOR);
    
    if (!menu || !toggle) return;
    
    if (isMenuOpen && !menu.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  }

  /**
   * Schließt Menü bei Escape-Taste
   */
  function handleKeydown(e) {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMenu();
      const toggle = document.querySelector(MENU_TOGGLE_SELECTOR);
      if (toggle) toggle.focus();
    }
  }

  /**
   * Smooth Scroll für Anchor Links
   */
  function handleAnchorClick(e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      closeMenu();
    }
  }

  /**
   * Markiert aktiven Nav-Link
   */
  function highlightActiveLink() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('[data-nav-link]');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || 
          (currentPath === '/' && href === '/') ||
          (href !== '/' && currentPath.startsWith(href))) {
        link.classList.add('text-accent');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('text-accent');
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Initialisiert die Navigation
   */
  function init() {
    // Mobile Menu Toggle
    document.addEventListener('click', function(e) {
      if (e.target.closest(MENU_TOGGLE_SELECTOR)) {
        e.preventDefault();
        toggleMenu();
      }
    });

    // Event Listener
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial
    handleScroll();
    highlightActiveLink();
  }

  // Öffentliche API
  window.Navigation = {
    init,
    openMenu,
    closeMenu,
    toggleMenu
  };

  // Auto-Init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
