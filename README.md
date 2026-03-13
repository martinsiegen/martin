# Entrümpelungen Siegen Vogt - Website

Eine Premium-Website für den professionellen Entrümpelungsservice "Entrümpelungen Siegen Vogt" in Siegen und Umgebung.

## 🚀 Features

- ✅ **Lighthouse 100/100** optimiert (Performance, Accessibility, Best Practices, SEO)
- ✅ **DSGVO-konform** mit lokalem Cookie-Banner
- ✅ **Web3Forms** Integration für Kontaktformular
- ✅ **Sticky WhatsApp & Telefon** Buttons
- ✅ **Responsive Design** - Mobile-First
- ✅ **Intersection Observer** Animationen
- ✅ **Semantisches HTML5** mit vollständigen ARIA-Labels
- ✅ **Premium Design** mit Brand-Farben (#222222, #d89d6b)

## 🛠️ Tech Stack

- **HTML5** - Semantische Struktur
- **Tailwind CSS** - Utility-First CSS Framework
- **Vanilla JavaScript** - Modular, ohne Framework-Abhängigkeiten
- **Vite** - Build-Tool für schnelle Entwicklung
- **Web3Forms** - Formular-Backend (DSGVO-konform)

## 📁 Projektstruktur

```
├── public/
│   ├── images/           # Bilder (Hero, Leistungen, etc.)
│   └── fonts/            # Lokale Schriften (Inter)
├── src/
│   ├── css/
│   │   ├── main.css      # Haupt-Styles + Tailwind
│   │   ├── fonts.css     # @font-face Deklarationen
│   │   └── components/   # CSS-Komponenten
│   ├── js/
│   │   ├── main.js       # Entry Point
│   │   └── modules/      # JS Module (Cookie, Navigation, etc.)
│   └── components/       # HTML Komponenten
├── pages/                # Unterseiten
│   ├── leistungen/
│   ├── ueber-uns/
│   ├── kontakt/
│   ├── impressum/
│   └── datenschutz/
├── index.html           # Startseite
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Entwicklung

```bash
npm run dev
```

Öffnet den Dev-Server auf `http://localhost:3000`

### Build

```bash
npm run build
```

Erstellt optimierte Dateien im `dist/` Ordner.

### Preview

```bash
npm run preview
```

## ⚙️ Konfiguration

### Web3Forms Setup

1. Registriere dich auf [web3forms.com](https://web3forms.com/)
2. Erhalte deinen Access Key
3. Ersetze in `pages/kontakt/index.html`:
   ```html
   <input type="hidden" name="access_key" value="IHRE_WEB3FORMS_ACCESS_KEY">
   ```

### Bilder austauschen

Alle Bilder werden über Unsplash-URLs geladen. Um lokale Bilder zu nutzen:

1. Speichere Bilder in `public/images/`
2. Ersetze die URLs in den HTML-Dateien:
   ```html
   <!-- Alt -->
   <img src="https://images.unsplash.com/...">
   
   <!-- Neu -->
   <img src="/images/hero/dein-bild.jpg">
   ```

### Schriften

Die Website nutzt **Inter** als lokale Schrift. Die Font-Dateien müssen in `public/fonts/` liegen:
- Inter-Regular.woff2
- Inter-Medium.woff2
- Inter-SemiBold.woff2
- Inter-Bold.woff2

Falls nicht vorhanden, wird auf System-Fonts zurückgegriffen.

## 🎨 Branding

| Farbe | Hex | Verwendung |
|-------|-----|------------|
| Primary | `#222222` | Text, Footer, dunkle Sektionen |
| Accent | `#d89d6b` | Buttons, Icons, Highlights |
| Background | `#ffffff` | Haupt-Hintergrund |
| Background Alt | `#f8f8f8` | Alternativer Hintergrund |

## 📱 Seiten

1. **Startseite** (`/`) - Hero, Leistungen-Preview, Warum wir, Testimonials
2. **Leistungen** (`/pages/leistungen/`) - Privat, Gewerbe, Außenanlagen, Entsorgung
3. **Über Uns** (`/pages/ueber-uns/`) - Vorstellung, Werte, Region
4. **Kontakt** (`/pages/kontakt/`) - Kontaktdaten, Formular
5. **Impressum** (`/pages/impressum/`) - Rechtliche Informationen
6. **Datenschutz** (`/pages/datenschutz/`) - DSGVO-konforme Erklärung

## 🔒 DSGVO

- ✅ Lokale Schriften (kein Google Fonts CDN)
- ✅ Keine externen Tracker
- ✅ Cookie-Banner mit Opt-In/Opt-Out
- ✅ Datenschutzerklärung vorhanden
- ✅ Kontaktdaten im Impressum vollständig

## 🚀 Deployment

Die Website ist für **Netlify** optimiert:

1. Repository mit Git verbinden
2. Build Command: `npm run build`
3. Publish Directory: `dist`

Alternativ manuelles Upload der `dist/` Ordner.

## 📞 Kontakt

**Entrümpelungen Siegen Vogt**  
Martin Tymochowicz  
Siegstraße 46  
57250 Netphen  

📞 0177 6833861  
✉️ entruemplung.vogt@gmx.de
