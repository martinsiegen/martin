# AGENTS.md - Entrümpelungen Siegen Vogt Website

> Dokumentation für AI Coding Agents. Diese Datei enthält alle relevanten Informationen über das Projekt, Technologie-Stack, Build-Prozess und Entwicklungsrichtlinien.

---

## Projekt-Übersicht

**Entrümpelungen Siegen Vogt** ist eine Premium-Website für einen professionellen Entrümpelungsservice in Siegen und Umgebung (Deutschland). Die Website ist als statische Multi-Page-Application (MPA) konzipiert und optimiert für Performance, Barrierefreiheit und SEO.

### Hauptmerkmale

- **Lighthouse 100/100** optimiert (Performance, Accessibility, Best Practices, SEO)
- **DSGVO-konform** mit lokalem Cookie-Banner (keine externen Tracker)
- **Web3Forms** Integration für Kontaktformular
- **Responsive Design** - Mobile-First Ansatz
- **Sticky WhatsApp & Telefon** Buttons
- **Semantisches HTML5** mit vollständigen ARIA-Labels
- **Intersection Observer** Animationen

---

## Technologie-Stack

| Kategorie | Technologie | Version |
|-----------|-------------|---------|
| Build Tool | Vite | ^5.0.8 |
| CSS Framework | Tailwind CSS | ^3.4.0 |
| CSS Post-Processing | PostCSS | ^8.4.32 |
| Autoprefixer | autoprefixer | ^10.4.16 |
| Sprache | Vanilla JavaScript (ES Modules) | - |
| Markup | HTML5 (Semantisch) | - |

### Keine Frontend-Frameworks

Dieses Projekt verwendet **keine** React, Vue, Angular oder ähnliche Frameworks. Es basiert auf:

- Reinem HTML5 mit semantischen Elementen
- Vanilla JavaScript (ES6+ Module Pattern)
- Tailwind CSS für Styling

---

## Projektstruktur

```
├── index.html                    # Startseite (Entry Point)
├── package.json                  # NPM Konfiguration
├── vite.config.js                # Vite Build-Konfiguration
├── tailwind.config.js            # Tailwind CSS Konfiguration
├── postcss.config.js             # PostCSS Konfiguration
├── .gitignore                    # Git Ignore Regeln
├── README.md                     # Benutzerdokumentation
├── AGENTS.md                     # Diese Datei
│
├── pages/                        # Unterseiten (Multi-Page Setup)
│   ├── leistungen/
│   │   └── index.html           # Leistungen-Seite
│   ├── ueber-uns/
│   │   └── index.html           # Über Uns-Seite
│   ├── kontakt/
│   │   └── index.html           # Kontakt-Seite mit Formular
│   ├── impressum/
│   │   └── index.html           # Impressum (gesetzlich erforderlich)
│   └── datenschutz/
│       └── index.html           # Datenschutzerklärung (DSGVO)
│
├── src/                          # Quellcode
│   ├── css/
│   │   ├── main.css             # Haupt-Stylesheet (Tailwind + Custom)
│   │   ├── fonts.css            # @font-face Deklarationen
│   │   └── components/          # Komponenten-spezifische CSS
│   │       ├── buttons.css
│   │       ├── cookie-banner.css
│   │       └── sticky-contact.css
│   │
│   ├── js/
│   │   ├── main.js              # JavaScript Entry Point
│   │   └── modules/             # JS Module (IIFE Pattern)
│   │       ├── animations.js    # Intersection Observer Animationen
│   │       ├── cookie-banner.js # DSGVO Cookie-Banner
│   │       ├── forms.js         # Formular-Validierung & Web3Forms
│   │       └── navigation.js    # Mobile Navigation & Scroll-Verhalten
│   │
│   └── components/              # HTML Komponenten (für Wiederverwendung)
│       ├── cookie-banner.html
│       ├── footer.html
│       ├── header.html
│       └── sticky-contact.html
│
├── public/                       # Statische Assets (werden kopiert)
│   ├── fonts/                   # Lokale Schriftarten (Inter)
│   └── images/                  # Bilder
│       ├── hero.png
│       ├── leistung1.png - leistung4.png
│       ├── logo.png
│       ├── uberuns.png
│       ├── icons/
│       │   └── favicon.svg
│       ├── hero/
│       ├── leistungen/
│       └── ueber-uns/
│
└── node_modules/                 # NPM Dependencies
```

---

## Build-System

### Vite Konfiguration

Das Projekt verwendet Vite als Build-Tool mit Multi-Page-Support:

```javascript
// vite.config.js
export default defineConfig({
  root: '.',
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        leistungen: resolve(__dirname, 'pages/leistungen/index.html'),
        'ueber-uns': resolve(__dirname, 'pages/ueber-uns/index.html'),
        kontakt: resolve(__dirname, 'pages/kontakt/index.html'),
        impressum: resolve(__dirname, 'pages/impressum/index.html'),
        datenschutz: resolve(__dirname, 'pages/datenschutz/index.html'),
      },
    },
    minify: 'terser',
    cssMinify: true,
    assetsInlineLimit: 4096,
  },
  publicDir: 'public',
  server: {
    port: 3000,
    open: true,
  },
});
```

### Verfügbare Scripts

```bash
# Entwicklungsserver starten (Port 3000)
npm run dev

# Produktionsbuild erstellen (Output: dist/)
npm run build

# Build lokal previewen
npm run preview
```

---

## Design-System

### Brand-Farben

| Name | Hex | Verwendung |
|------|-----|------------|
| Primary | `#222222` | Text, Footer, dunkle Sektionen |
| Primary Light | `#333333` | Hover-Zustände |
| Primary Dark | `#111111` | Akzente |
| Accent | `#d89d6b` | Buttons, Icons, Highlights (Gold/Kupfer) |
| Accent Hover | `#c48a58` | Button-Hover |
| Accent Light | `#e4b896` | Subtile Akzente |
| Background | `#ffffff` | Haupt-Hintergrund |
| Background Alt | `#f8f8f8` | Alternativer Hintergrund |
| Background Muted | `#f3f3f3` | Subtile Bereiche |

### Typografie

- **Primäre Schrift**: Inter (lokal gehostet)
- **Fallback**: system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif

### Tailwind Custom Components

```css
/* Buttons */
.btn-primary      /* Gold-Button mit Schatten */
.btn-secondary    /* Outline-Button */
.btn-ghost        /* Weißer Outline für dunkle Hintergründe */

/* Layout */
.section-container  /* Volle Breite mit responsivem Padding */
.section-inner      /* Max-width 7xl, zentriert */
.section-padding    /* Standard-Section-Abstand */

/* Typografie */
.heading-xl         /* 4xl-6xl, fett */
.heading-lg         /* 3xl-5xl, fett */
.heading-md         /* 2xl-3xl, fett */
.heading-sm         /* xl-2xl, semibold */
.text-body          /* Basis-Body-Text */
.text-body-sm       /* Kleiner Body-Text */

/* Utilities */
.animate-on-scroll  /* Für Scroll-Animationen */
.delay-{100-500}    /* Stagger-Delays */
.text-balance       /* Bessere Textumbrüche */
```

---

## JavaScript-Architektur

### Modul-Pattern (IIFE)

Alle JavaScript-Module verwenden das **Immediately Invoked Function Expression (IIFE)** Pattern:

```javascript
(function() {
  'use strict';

  // Private Variablen
  const SELECTOR = '[data-element]';
  let state = false;

  // Private Funktionen
  function privateFunction() { }

  // Öffentliche API
  window.ModuleName = {
    init,
    publicMethod
  };

  // Auto-Initialisierung
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

### Module

| Modul | Datei | Verantwortung |
|-------|-------|---------------|
| Navigation | `navigation.js` | Mobile Menü, Header-Scroll-Effekt, Active-Link-Highlighting |
| Cookie Banner | `cookie-banner.js` | DSGVO-konforme Einwilligungsverwaltung (localStorage) |
| Animations | `animations.js` | Intersection Observer, Parallax, Counter-Animationen |
| Forms | `forms.js` | Formular-Validierung, Web3Forms Integration |

### Data-Attribute für JS-Hooks

Verwende `data-*` Attribute für JavaScript-Selektoren, nie Klassen:

```html
<!-- Richtig -->
<button data-menu-toggle>Menü</button>
<header data-header>...</header>

<!-- Falsch -->
<button class="menu-toggle">Menü</button>
```

---

## Barrierefreiheit (A11y)

### Pflicht-Standards

- **Semantisches HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **ARIA-Labels**: Alle interaktiven Elemente haben aria-label/aria-labelledby
- **Skip-Link**: `<a href="#main-content" class="skip-link">` am Seitenanfang
- **Fokus-Styles**: Hoher Kontrast mit `outline-2 outline-accent`
- **Keyboard-Navigation**: Alle Funktionen per Tastatur bedienbar
- **Alt-Texte**: Alle Bilder haben beschreibende Alt-Texte

### ARIA-Patterns

```html
<!-- Navigation -->
<nav aria-label="Hauptnavigation">
  <a href="/" aria-current="page">Startseite</a>
</nav>

<!-- Mobile Menu -->
<button aria-expanded="false" aria-controls="mobile-menu" aria-label="Menü öffnen">
<div id="mobile-menu" aria-hidden="true">

<!-- Live-Regionen -->
<div role="alert" aria-live="polite">
```

---

## DSGVO & Datenschutz

### Implementierte Maßnahmen

- ✅ **Lokale Schriften**: Kein Google Fonts CDN
- ✅ **Keine externen Tracker**: Kein Google Analytics, Facebook Pixel, etc.
- ✅ **Cookie-Banner**: Opt-In/Opt-Out mit localStorage
- ✅ **Impressum**: Vollständige Kontaktdaten
- ✅ **Datenschutzerklärung**: DSGVO-konforme Erklärung

### Cookie-Banner API

```javascript
// Prüfe Einwilligung
window.CookieConsent.hasConsent(); // boolean

// Event-Listener
window.addEventListener('cookieConsentChanged', (e) => {
  console.log(e.detail.accepted); // true/false
});
```

---

## Formular-Handling

### Web3Forms Integration

Das Kontaktformular verwendet [Web3Forms](https://web3forms.com/) für serverlose Formular-Verarbeitung:

```html
<form action="https://api.web3forms.com/submit" method="POST" data-contact-form>
  <input type="hidden" name="access_key" value="IHRE_WEB3FORMS_ACCESS_KEY">
  <!-- Formularfelder -->
</form>
```

### Setup

1. Auf web3forms.com registrieren
2. Access Key erhalten
3. In `pages/kontakt/index.html` einfügen

---

## Deployment

### Voraussetzungen

- Node.js (LTS empfohlen)
- npm

### Build für Produktion

```bash
npm install
npm run build
```

Der `dist/` Ordner enthält die optimierten statischen Dateien.

### Hosting-Optionen

**Empfohlen: Netlify**

- Build Command: `npm run build`
- Publish Directory: `dist`

**Alternativ:**
- Statischer Webhosting (Apache, Nginx)
- GitHub Pages
- Vercel
- Beliebiger FTP-Hosting

---

## Code-Style Guidelines

### Allgemein

- **Sprache**: Deutsch für Kommentare, Benutzer-UI und Dokumentation
- **Variablennamen**: camelCase für JavaScript, kebab-case für CSS
- **Semikolons**: Immer verwenden
- **Quotes**: Single quotes für JavaScript, double quotes für HTML

### HTML

```html
<!-- Richtige Struktur -->
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Seitentitel | Entrümpelungen Siegen Vogt</title>
  <meta name="description" content="Beschreibung">
</head>
```

### CSS/Tailwind

```css
/* Custom CSS mit @layer */
@layer components {
  .custom-component {
    @apply existing-tailwind-classes;
    custom-property: value;
  }
}
```

### JavaScript

```javascript
// Konstanten in UPPER_SNAKE_CASE
const API_URL = 'https://api.example.com';

// Funktionen: arrow functions für kurze, declarations für komplexe
const helper = () => value;

function complexFunction() {
  // Implementation
}

// Event Listener mit named functions (nicht anonym)
element.addEventListener('click', handleClick);
```

---

## Testen

### Manuelle Tests

Vor jedem Deployment prüfen:

1. **Lighthouse** Audit (alle 4 Kategorien)
2. **Mobile** Ansicht (Chrome DevTools)
3. **Keyboard-Navigation** (Tab, Enter, Escape)
4. **Screenreader** Test (NVDA/VoiceOver)
5. **Formular** Absendung (Testnachricht)
6. **Cookie-Banner** Akzeptieren/Ablehnen

### Browser-Kompatibilität

- Chrome/Edge (letzte 2 Versionen)
- Firefox (letzte 2 Versionen)
- Safari (letzte 2 Versionen)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

---

## Kontakt & Geschäftsinformationen

Falls Änderungen an Kontaktdaten erforderlich:

```
Entrümpelungen Siegen Vogt
Martin Tymochowicz
Siegstraße 46
57250 Netphen

Tel: 0177 6833861
Email: entruemplung.vogt@gmx.de
```

Diese Daten erscheinen in:
- `index.html` (Header/Footer)
- `pages/kontakt/index.html`
- `pages/impressum/index.html`
- `README.md`

---

## Häufige Änderungen

### Neue Seite hinzufügen

1. Ordner in `pages/neue-seite/` erstellen
2. `index.html` mit Standard-Template erstellen
3. In `vite.config.js` als Input hinzufügen
4. Navigation in allen HTML-Dateien aktualisieren

### Neues Bild hinzufügen

1. Bild in `public/images/` speichern
2. In HTML referenzieren: `/images/bildname.jpg`
3. Alt-Text immer angeben

### Farben ändern

Tailwind-Konfiguration in `tailwind.config.js` anpassen:

```javascript
colors: {
  primary: { DEFAULT: '#neue-farbe' },
  accent: { DEFAULT: '#neue-akzentfarbe' },
}
```

---

## Troubleshooting

### Häufige Probleme

| Problem | Lösung |
|---------|--------|
| `vite` Befehl nicht gefunden | `npm install` ausführen |
| Änderungen nicht sichtbar | Browser-Cache leeren, Vite neu starten |
| Build schlägt fehl | `node_modules` löschen, `npm install` |
| Tailwind-Klassen fehlen | `content` in `tailwind.config.js` prüfen |

---

*Letzte Aktualisierung: 2026-03-11*
