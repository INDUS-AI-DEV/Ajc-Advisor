CA Website — Static Site

Overview
- Static, responsive website built from dump.txt content and inspired by registerkaro.in layout patterns.
- No backend required. Contact works via `mailto:` and WhatsApp links.

Structure
- index.html — main page with all sections
- assets/css/style.css — styles and layout
- assets/js/main.js — UX helpers (mailto builder, year, carousel)
- assets/img/logo.svg — placeholder logo (replace with your own)
- assets/img/hero/slide1.svg, slide2.svg, slide3.svg — hero carousel images

Usage
- Open `index.html` directly in a browser, or serve statically (recommended for fonts):
  - Python: `python -m http.server 8080`
  - Node (http-server): `npx http-server -p 8080`
  - PowerShell: `Start-Process http://localhost:8080` after starting a server

Customize
- Company name: shown as “A J C & Co  Chartered Accountants.” in the navbar, hero, and footer — edit in `index.html`.
- Logo: replace `assets/img/logo.svg` with your logo file, keep the same path/name or update the `<img>` `src` in `index.html`.
- Hero carousel: replace `assets/img/hero/slide1.svg`, `slide2.svg`, `slide3.svg` with JPG/PNG/SVG images. Keep file names or update the inline URLs in the hero slides.
- Update phone/email/WhatsApp in `index.html` topbar, hero actions, and footer.
- Modify services and authority desk content within `index.html`.

Notes
- The contact form opens your default email client using a prefilled message. A WhatsApp fallback prompt appears if email failed to open.
- Carousel supports autoplay, dots, prev/next, hover‑pause, keyboard arrows, and touch swipe. Respects `prefers-reduced-motion`.
- All icons are lightweight text/emojis for reliability; you can swap for SVG/icon fonts if desired.
