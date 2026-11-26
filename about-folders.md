# Folder & File Structure Guide

```
.
├── index.html                           # Document metadata & Google Fonts (Inter, Space Grotesk, JetBrains Mono)
├── package.json                         # Dependencies (React 18, Three.js, R3F v8, GSAP, Lenis, Tailwind, Lucide)
├── tailwind.config.js                   # Monochrome obsidian/matte/silver palette & font families
├── vite.config.js                       # Vite build config (VITE_BASE, manualChunks vendor splitting, dist/)
├── public/
│   ├── favicon.svg                      # Minimalist MD geometric monogram icon
│   ├── audio/
│   │   └── space-theme.mp3              # Background ambient space soundtrack
│   └── images/
│       ├── earth-globe.jpg              # Full-globe Earth photograph (1024×1024)
│       ├── earth-horizon.jpg            # Initial uploaded Earth horizon photograph
│       ├── hero-comet.png               # Transparent shooting comet with tail
│       ├── hero-earth-bw.png            # Monochrome Earth horizon for Hero lower-left
│       ├── hero-galaxy.jpg              # Spiral galaxy for Hero upper-left
│       ├── hero-moon.jpg                # Crescent moon for Hero upper-right (rotated 180°)
│       ├── mayukh-portrait.jpg          # Original black-and-white portrait photograph
│       ├── now-code-panel.png           # High-res floating code panel visual (1024×571)
│       ├── now-uem-campus.jpg           # High-res UEM Kolkata night campus visual (1024×571)
│       ├── origin-bankura.jpg           # High-res Bankura temple & WB map visual (1024×571)
│       ├── origin-kolkata.png           # High-res Kolkata Victoria Memorial visual (1024×571)
│       ├── rock-1.png                   # Space rock 1 (1024×1024)
│       ├── rock-2.jpg                   # Space rock 2 (1024×1024)
│       ├── rock-3.jpg                   # Space rock 3 (1024×1024)
│       ├── rock-4.jpg                   # Space rock 4 (1024×1024)
│       └── rock-5.jpg                   # Space rock 5 (1024×1024)
└── src/
    ├── main.jsx                         # React root mount
    ├── App.jsx                          # Lenis + GSAP ScrollTrigger sync, pointer parallax, section spy & layout
    ├── data/
    │   └── portfolio.js                 # Navigation, Hero assets, Origin, Skills details, Now, Contact & Final copy
    ├── hooks/
    │   ├── useDeviceCapabilities.js     # Mobile, WebGL, low-power, and prefers-reduced-motion detection
    │   └── useSpaceAudio.js             # HTML5 MP3 autoplay, fade-in/out, visibility pause & mute persistence
    ├── styles/
    │   └── index.css                    # Tailwind layers, masks, orbit/wave/comet keyframes & reduced-motion CSS
    └── components/
        ├── layout/
        │   └── Navbar.jsx               # Fixed minimal navigation bar and mobile hamburger drawer
        ├── sections/
        │   ├── HeroSection.jsx          # Section 01: Portrait, cosmic elements, post-load reveal & scroll dispersion
        │   ├── OriginSection.jsx        # Section 02: Tajpur, Bankura -> Kolkata floating imagery & scroll scrub
        │   ├── EarthSection.jsx         # Pinned GSAP ScrollTrigger clockwise Earth showcase
        │   ├── SkillsSection.jsx        # Section 03: Rolling orbital tool ring + hover-pause details panel
        │   ├── NowSection.jsx           # Section 04: First-year B.Tech CSE @ UEM Kolkata floating visuals
        │   ├── ContactSection.jsx       # Section 05: Alternating Left -> Right -> Left GitHub, LinkedIn & Email
        │   └── FinalSection.jsx         # Section 06: Text-only scroll zoom-out over Earth, CTA & footer
        ├── three/
        │   ├── SpaceBackdrop.jsx        # Lazy-loaded SpaceScene wrapper with WebGL ErrorBoundary
        │   ├── SpaceFallback.jsx        # Lightweight CSS starfield fallback
        │   └── SpaceScene.jsx           # Three.js Canvas: CameraRig & dual-layer monochrome StarField
        └── ui/
            ├── AudioController.jsx      # Fixed bottom-right single mute/unmute speaker button
            └── LoadingScreen.jsx        # Minimal animated MD monogram preloader
```
