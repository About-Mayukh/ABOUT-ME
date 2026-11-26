# MAYUKH DEY — BEYOND THE ORDINARY.

> A cinematic, scroll-driven 3D personal portfolio website for **Mayukh Dey**, a first-year B.Tech Computer Science and Engineering student at **UEM Kolkata** specializing in IoT, Cyber Security & Blockchain Technology.

---

## Visual Identity & Experience

- **Theme**: Pure black (`#000000`) backdrop, white and silver typography, matte-black cards with subtle grey borders, monochrome photography, and a Three.js starfield canvas.
- **Scroll Storytelling**: Smooth scrolling powered by **Lenis** and synchronized with **GSAP ScrollTrigger** across every section.
- **Hero Cosmic Composition (`#home`)**:
  - Preserved original B&W portrait (`public/images/mayukh-portrait.jpg`) with vertical + radial alpha feathering and subtle mouse/touch parallax.
  - Clockwise-rotating spiral galaxy (`hero-galaxy.jpg`), 180°-rotated stationary crescent moon (`hero-moon.jpg`), bottom-left monochrome Earth horizon (`hero-earth-bw.png`), five floating high-resolution space rocks (`rock-1.png`, `rock-2.jpg`–`rock-5.jpg`), and a smaller diagonal shooting comet (`hero-comet.png`).
  - Slow post-load entrance followed by outward scroll dispersion when scrolling down (reversible on scroll up).
- **Background Soundtrack**:
  - Plays `public/audio/space-theme.mp3` via HTML5 Audio (`useSpaceAudio.js`) with smooth `requestAnimationFrame` fades, autoplay on load with first-gesture unlock fallback, `visibilitychange` / `pagehide` pause & resume, and a single bottom-right mute/unmute speaker button (`AudioController.jsx`) saved in `sessionStorage`.

---

## Website Sections

1. **Introduction (`#home`)** — Full-screen cosmic black hero with Mayukh Dey's portrait, `"BEYOND THE ORDINARY."` headline, and `SCROLL DOWN` action.
2. **Origin (`#origin`)** — `"WHERE I'M FROM"` highlighting `TAJPUR, BANKURA` to `KOLKATA` alongside floating/waving monochrome visuals (`origin-bankura.jpg`, `origin-kolkata.png`) that appear and exit cleanly on scroll.
3. **Earth Orbit (`#earth-orbit`)** — Pinned GSAP `ScrollTrigger` experience showcasing the full-globe Earth photograph (`earth-globe.jpg`) with continuous clockwise rotation and smooth scroll-controlled scale and exit before releasing to the next section.
4. **Skills (`#skills`)** — `"TOOLS I WORK WITH"` featuring a continuous clockwise rolling orbital ring of custom SVG tool logos (`MS Word`, `Excel`, `PowerPoint`, `VS Code`, `React`, `Redis`, `Prompt Engineering`) entering from the left and an interactive full-details card entering from the right; holding the cursor on any logo pauses the orbit and reveals its details.
5. **Now (`#now`)** — `"FIRST-YEAR B.TECH CSE"` (`IoT, Cyber Security & Blockchain Technology`, `UEM KOLKATA`) framed by floating/waving monochrome visuals (`now-code-panel.png`, `now-uem-campus.jpg`) with bidirectional scroll entrance and exit.
6. **Connect (`#contact`)** — `"LET'S CONNECT."` staggered contact cards (`GitHub`, `LinkedIn`, `Email`) sliding in alternately from left → right → left on scroll.
7. **Final Experience (`#journey`)** — `"THE JOURNEY NEVER ENDS."` with text-only zoom-out on scroll over the rotating Earth (`earth-globe.jpg`), a `BACK TO THE BEGINNING` button, and footer (`© 2026 MAYUKH DEY | DESIGNED WITH CURIOSITY.`).

---

## Quick Start

### Prerequisites
- **Node.js** v18+ (v20 LTS recommended)
- **npm** v9+

### Installation & Local Development
```bash
git clone https://github.com/About-Mayukh/ABOUT-ME.git
cd ABOUT-ME
npm install
npm run dev
```
Open the local Vite URL printed in your terminal (default `http://localhost:5173`).

### Production Build & Preview
```bash
npm run build
npm run preview
```

---

## Technology Stack

- **Framework**: React 18 + Vite 5 (`manualChunks` vendor splitting)
- **3D Starfield**: Three.js + React Three Fiber (`@react-three/fiber`) + `@react-three/drei`
- **Animation & Scroll**: GSAP (`ScrollTrigger`) + Lenis
- **Styling & Icons**: Tailwind CSS + Lucide React
- **Audio**: HTML5 Audio (`public/audio/space-theme.mp3` managed by `src/hooks/useSpaceAudio.js`)

---

## Contact

- **GitHub**: [github.com/About-Mayukh](https://github.com/About-Mayukh)
- **LinkedIn**: [linkedin.com/in/mayukh-dey-b52968410](https://www.linkedin.com/in/mayukh-dey-b52968410/)
- **Email**: `mayukhdey9920.apple@gmail.com`
