/**
 * Forms - Web3Forms Integration & Formular-Validierung
 */

(function() {
  'use strict';

  const FORM_SELECTOR = '[data-contact-form]';
  const SUBMIT_BUTTON_SELECTOR = '[type="submit"]';

  /**
   * Zeigt Erfolgsmeldung an
   */
  function showSuccess(form) {
    const successMessage = form.querySelector('[data-success-message]');
    const formContent = form.querySelector('[data-form-content]');
    
    if (successMessage) {
      successMessage.classList.remove('hidden');
      successMessage.classList.add('block');
    }
    
    if (formContent) {
      formContent.classList.add('hidden');
    }
    
    // Scroll zu Erfolgsmeldung
    successMessage?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /**
   * Zeigt Fehlermeldung an
   */
  function showError(form, message) {
    const errorMessage = form.querySelector('[data-error-message]');
    
    if (errorMessage) {
      errorMessage.textContent = message || 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.';
      errorMessage.classList.remove('hidden');
      errorMessage.classList.add('block');
      
      setTimeout(() => {
        errorMessage.classList.add('hidden');
        errorMessage.classList.remove('block');
      }, 5000);
    }
  }

  /**
   * Setzt Ladezustand des Buttons
   */
  function setLoading(button, isLoading) {
    if (!button) return;
    
    if (isLoading) {
      button.disabled = true;
      button.dataset.originalText = button.textContent;
      button.textContent = 'Wird gesendet...';
      button.classList.add('btn-loading');
    } else {
      button.disabled = false;
      button.textContent = button.dataset.originalText || 'Absenden';
      button.classList.remove('btn-loading');
    }
  }

  /**
   * Validiert ein Feld
   */
  function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.required;
    
    // Reset
    field.classList.remove('border-red-500');
    
    // Prüfe Required
    if (required && !value) {
      field.classList.add('border-red-500');
      return false;
    }
    
    // E-Mail Validierung
    if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        field.classList.add('border-red-500');
        return false;
      }
    }
    
    // Telefon Validierung (optional)
    if (type === 'tel' && value) {
      const phoneRegex = /^[\d\s\-\+\(\)]{6,}$/;
      if (!phoneRegex.test(value)) {
        field.classList.add('border-red-500');
        return false;
      }
    }
    
    return true;
  }

  /**
   * Validiert das gesamte Formular
   */
  function validateForm(form) {
    const fields = form.querySelectorAll('input, textarea, select');
    let isValid = true;
    
    fields.forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });
    
    return isValid;
  }

  /**
   * Handhabt Formular-Absendung
   */
  async function handleSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitButton = form.querySelector(SUBMIT_BUTTON_SELECTOR);
    
    // Validiere
    if (!validateForm(form)) {
      showError(form, 'Bitte füllen Sie alle Pflichtfelder korrekt aus.');
      return;
    }
    
    // Ladezustand
    setLoading(submitButton, true);
    
    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        showSuccess(form);
        form.reset();
      } else {
        throw new Error('Server-Fehler');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showError(form, 'Nachricht konnte nicht gesendet werden. Bitte rufen Sie uns direkt an: 0177 6833861');
    } finally {
      setLoading(submitButton, false);
    }
  }

  /**
   * Fügt Live-Validierung hinzu
   */
  function addLiveValidation(form) {
    const fields = form.querySelectorAll('input, textarea, select');
    
    fields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('border-red-500')) {
          validateField(field);
        }
      });
    });
  }

  /**
   * Initialisiert alle Formulare
   */
  function init() {
    const forms = document.querySelectorAll(FORM_SELECTOR);
    
    forms.forEach(form => {
      form.addEventListener('submit', handleSubmit);
      addLiveValidation(form);
    });
  }

  // Öffentliche API
  window.Forms = {
    init,
    validateForm,
    validateField
  };

  // Auto-Init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
