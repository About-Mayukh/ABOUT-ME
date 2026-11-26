import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { useSpaceAudio } from './hooks/useSpaceAudio';
import { NAV_ITEMS } from './data/portfolio';
import LoadingScreen from './components/ui/LoadingScreen';
import AudioController from './components/ui/AudioController';
import Navbar from './components/layout/Navbar';
import SpaceBackdrop from './components/three/SpaceBackdrop';
import HeroSection from './components/sections/HeroSection';
import OriginSection from './components/sections/OriginSection';
import EarthSection from './components/sections/EarthSection';
import SkillsSection from './components/sections/SkillsSection';
import NowSection from './components/sections/NowSection';
import ContactSection from './components/sections/ContactSection';
import FinalSection from './components/sections/FinalSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { prefersReducedMotion, enableFull3D, enableLite3D } = useDeviceCapabilities();
  const [activeSection, setActiveSection] = useState('home');
  const [isReady, setIsReady] = useState(false);

  const lenisRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  const {
    isSupported: audioSupported,
    isMuted: audioMuted,
    toggleMute: toggleAudioMute,
  } = useSpaceAudio();

  // Safety timeout so loading screen never blocks even if portrait was cached before mount
  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  // Initialize Lenis smooth scrolling & sync with GSAP ScrollTrigger + scroll audio
  useEffect(() => {
    const updateScrollProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const next = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      scrollProgressRef.current = next;
    };

    updateScrollProgress();

    if (prefersReducedMotion) {
      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      return () => window.removeEventListener('scroll', updateScrollProgress);
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      updateScrollProgress();
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Ensure ScrollTrigger recalculates after pinned EarthSection mounts
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Global mouse & touch parallax tracker for starfield depth
  useEffect(() => {
    if (prefersReducedMotion) return;

    const updatePointer = (clientX, clientY) => {
      mouseRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (clientY / window.innerHeight) * 2 - 1;
    };

    const handleMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [prefersReducedMotion]);

  // Active navigation section spy
  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), 'earth-orbit', 'journey'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const raw = entry.target.id;
            const mapped =
              raw === 'earth-orbit' ? 'origin' : raw === 'journey' ? 'contact' : raw;
            setActiveSection(mapped);
          }
        });
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (id) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, {
          duration: 1.35,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-black text-white">
      <LoadingScreen isReady={isReady} prefersReducedMotion={prefersReducedMotion} />

      <SpaceBackdrop
        enableFull3D={enableFull3D}
        enableLite3D={enableLite3D}
        scrollProgressRef={scrollProgressRef}
        mouseRef={mouseRef}
      />

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <HeroSection
          onScrollDown={scrollToSection}
          prefersReducedMotion={prefersReducedMotion}
          onPortraitLoaded={() => setIsReady(true)}
          isLoaded={isReady}
        />
        <OriginSection prefersReducedMotion={prefersReducedMotion} />
        <EarthSection prefersReducedMotion={prefersReducedMotion} />
        <SkillsSection prefersReducedMotion={prefersReducedMotion} />
        <NowSection prefersReducedMotion={prefersReducedMotion} />
        <ContactSection prefersReducedMotion={prefersReducedMotion} />
      </main>

      <FinalSection
        onBackToTop={() => scrollToSection('home')}
        prefersReducedMotion={prefersReducedMotion}
      />

      <AudioController
        isSupported={audioSupported}
        isMuted={audioMuted}
        onToggleMute={toggleAudioMute}
      />
    </div>
  );
}

export default App;
