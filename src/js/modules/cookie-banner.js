/**
 * Cookie Banner - DSGVO-konforme Einwilligungsverwaltung
 * Speichert Präferenzen im localStorage
 */

(function() {
  'use strict';

  const COOKIE_KEY = 'esv_cookie_consent';
  const COOKIE_VERSION = '1.0';

  /**
   * Prüft, ob der Benutzer bereits eine Entscheidung getroffen hat
   */
  function hasConsent() {
    try {
      const stored = localStorage.getItem(COOKIE_KEY);
      if (!stored) return false;
      
      const data = JSON.parse(stored);
      return data.version === COOKIE_VERSION;
    } catch (e) {
      return false;
    }
  }

  /**
   * Speichert die Einwilligung
   */
  function setConsent(accepted) {
    try {
      localStorage.setItem(COOKIE_KEY, JSON.stringify({
        version: COOKIE_VERSION,
        accepted: accepted,
        date: new Date().toISOString()
      }));
      
      // Custom Event für andere Skripte
      window.dispatchEvent(new CustomEvent('cookieConsentChanged', { 
        detail: { accepted } 
      }));
    } catch (e) {
      console.error('Cookie consent could not be saved:', e);
    }
  }

  /**
   * Zeigt den Cookie-Banner an
   */
  function showBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
      // Kleiner Delay für bessere UX
      setTimeout(() => {
        banner.classList.add('is-visible');
        banner.setAttribute('aria-hidden', 'false');
      }, 1000);
    }
  }

  /**
   * Versteckt den Cookie-Banner
   */
  function hideBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
      banner.classList.remove('is-visible');
      banner.setAttribute('aria-hidden', 'true');
    }
  }

  /**
   * Initialisiert den Cookie-Banner
   */
  function init() {
    // Prüfe, ob bereits eine Entscheidung existiert
    if (hasConsent()) {
      return;
    }

    // Zeige Banner, wenn DOM bereit
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showBanner);
    } else {
      showBanner();
    }

    // Event Listener für Buttons
    document.addEventListener('click', function(e) {
      const acceptBtn = e.target.closest('[data-cookie-accept]');
      const declineBtn = e.target.closest('[data-cookie-decline]');

      if (acceptBtn) {
        e.preventDefault();
        setConsent(true);
        hideBanner();
      }

      if (declineBtn) {
        e.preventDefault();
        setConsent(false);
        hideBanner();
      }
    });
  }

  // Öffentliche API
  window.CookieConsent = {
    init,
    hasConsent: () => {
      try {
        const stored = localStorage.getItem(COOKIE_KEY);
        if (!stored) return false;
        return JSON.parse(stored).accepted === true;
      } catch (e) {
        return false;
      }
    }
  };

  // Auto-Init
  init();
})();
