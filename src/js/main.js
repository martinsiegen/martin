/**
 * Main JavaScript Entry Point
 * Importiert und initialisiert alle Module
 */

// Module importieren
import './modules/cookie-banner.js';
import './modules/navigation.js';
import './modules/animations.js';
import './modules/forms.js';

// Zusätzliche CSS-Dateien laden
import '../css/components/cookie-banner.css';
import '../css/components/sticky-contact.css';
import '../css/components/buttons.css';

/**
 * Utility: Aktuelles Jahr im Footer aktualisieren
 */
function updateCurrentYear() {
  const yearElements = document.querySelectorAll('[data-current-year]');
  const currentYear = new Date().getFullYear();
  yearElements.forEach(el => {
    el.textContent = currentYear;
  });
}

/**
 * Utility: Telefonnummer-Formatierung
 */
function formatPhoneNumbers() {
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(link => {
    const number = link.getAttribute('href').replace('tel:', '');
    // Formatiere: 0177 6833861
    if (number.length === 11 && !link.textContent.includes(' ')) {
      const formatted = number.replace(/(\d{4})(\d{7})/, '$1 $2');
      if (link.textContent.trim() === number) {
        link.textContent = formatted;
      }
    }
  });
}

/**
 * Initialisierung wenn DOM bereit
 */
document.addEventListener('DOMContentLoaded', () => {
  updateCurrentYear();
  formatPhoneNumbers();
  
  console.log('Entrümpelungen Siegen Vogt - Website initialized');
});
