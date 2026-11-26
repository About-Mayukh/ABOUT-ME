# About Mayukh Dey Portfolio — Design & Architecture

## 1. Overview
This project is a personal scroll-driven portfolio built for **Mayukh Dey** (`https://github.com/About-Mayukh/ABOUT-ME.git`), presenting his journey from **Tajpur, Bankura** to **UEM Kolkata**, the everyday tools and foundations he works with, and direct ways to connect—without fabricated credentials or exaggerated engineering claims.

---

## 2. Core Design Decisions

### A. Original Photography & Seamless Blending
- **Portrait (`public/images/mayukh-portrait.jpg`)**: Monochrome treatment with nested vertical linear and elliptical radial CSS masks (`.portrait-mask-vertical`, `.portrait-mask-radial`) so hair, shoulders, and clothing dissolve seamlessly into `#000000` without modifying facial features.
- **Hero Cosmic Composition**: Combines `hero-galaxy.jpg` (clockwise spin), `hero-moon.jpg` (`180°` rotated stationary crescent), `hero-earth-bw.png` (bottom-left horizon), `rock-1.png` + `rock-2.jpg`–`rock-5.jpg` (5 floating space rocks), and `hero-comet.png` (corner-to-corner meteor sweep) using `mix-blend-screen` and radial edge masks.
- **Earth Globe (`public/images/earth-globe.jpg`)**: Isolated via `radial-gradient(circle closest-side at 50% 50%, ...)` inside `.earth-mask-feathered` so the planet rotates smoothly clockwise without square corners or artificial sphere holograms.
- **Origin & Now Visuals**: `origin-bankura.jpg`, `origin-kolkata.png`, `now-code-panel.png`, and `now-uem-campus.jpg` (`1024×571`) use `.origin-mask-x`, `.origin-mask-y`, and `.space-float-wave-a` / `.space-float-wave-b` floating wave motion.

### B. Non-Conflicting Bidirectional GSAP Scroll Choreography
- Intro reveal tweens and scroll-scrubbed exit/entry tweens are placed on separate nested DOM wrappers with linear (`ease: 'none'`) `ScrollTrigger` scrubs (`invalidateOnRefresh: true`) so animations remain visibly active through the viewport and reverse accurately when scrolling up.
- `EarthSection` (`#earth-orbit`) uses a temporary GSAP `pin: true` (`+=130%`) and exits completely before releasing into `SkillsSection`.
- `SkillsSection` (`#skills`) pairs a rolling orbital ring (entering from left) with a cursor-hold pause and full-details card (entering from right).
- `ContactSection` (`#contact`) animates cards alternately from left → right → left (`-320px`, `+320px`, `-320px`).
- `FinalSection` (`#journey`) applies a scroll-scrubbed zoom-out (`scale: 2.35 → 1`) strictly to the headline and supporting text wrapper.

### C. Background MP3 Audio System
- Managed by `src/hooks/useSpaceAudio.js` and `src/components/ui/AudioController.jsx` using `public/audio/space-theme.mp3`.
- Attempts autoplay on page load with smooth `requestAnimationFrame` volume fades (`0 → 0.55`), registers one-time first-gesture unlock listeners when browser autoplay policy suspends playback, pauses/resumes on `visibilitychange` and `pagehide`, and persists mute preference in `sessionStorage` via a single bottom-right speaker button.

### D. Mobile Responsiveness, Starfield Optimization & Fallbacks
- `src/hooks/useDeviceCapabilities.js` inspects viewport width, `prefers-reduced-motion`, WebGL support, and low-power hints (`hardwareConcurrency`, `deviceMemory`, `saveData`).
- `SpaceScene.jsx` renders a pure `#000000` dual-layer monochrome `StarField` (`420` stars on mobile lite 3D vs `1500` on desktop), falling back to `SpaceFallback.jsx` on reduced-motion, low-power, or non-WebGL browsers.

---

## 3. Build & Chunk Optimization

`vite.config.js` splits vendor dependencies into `three-vendor`, `r3f-vendor`, `motion-vendor`, and `react-vendor` with `chunkSizeWarningLimit: 800` for clean caching and zero build warnings.
