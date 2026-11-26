import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({
  onScrollDown,
  prefersReducedMotion,
  onPortraitLoaded,
  isLoaded = true,
}) {
  const sectionRef = useRef(null);

  // Outer scroll-scrubbed refs ("out of the box" & disappear on scroll)
  const galaxyScrollRef = useRef(null);
  const moonScrollRef = useRef(null);
  const earthBwScrollRef = useRef(null);
  const cometScrollRef = useRef(null);
  const rockScrollRefs = useRef([]);
  const portraitScrollRef = useRef(null);
  const copyScrollRef = useRef(null);

  // Inner intro refs (slowly appear once page load finishes)
  const galaxyIntroRef = useRef(null);
  const moonIntroRef = useRef(null);
  const earthBwIntroRef = useRef(null);
  const rockIntroRefs = useRef([]);
  const portraitIntroRef = useRef(null);
  const portraitParallaxRef = useRef(null);

  // 1. Page-load-ended slow cinematic entrance (runs once when isLoaded becomes true)
  useEffect(() => {
    if (prefersReducedMotion || !isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.14,
          ease: 'power3.out',
          delay: 0.72,
        }
      );

      gsap.fromTo(
        portraitIntroRef.current,
        { scale: 1.06, y: 18, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 1.5, ease: 'power2.out', delay: 0.68 }
      );

      gsap.fromTo(
        galaxyIntroRef.current,
        { scale: 0.88, opacity: 0 },
        { scale: 1, opacity: 0.68, duration: 1.75, ease: 'power2.out', delay: 0.82 }
      );

      gsap.fromTo(
        moonIntroRef.current,
        { x: 26, scale: 0.92, opacity: 0 },
        { x: 0, scale: 1, opacity: 0.92, duration: 1.6, ease: 'power2.out', delay: 0.88 }
      );

      gsap.fromTo(
        earthBwIntroRef.current,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 0.92, duration: 1.7, ease: 'power2.out', delay: 0.84 }
      );

      HERO_DATA.rocks.forEach((rock, idx) => {
        const el = rockIntroRefs.current[idx];
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 26, scale: 0.86, opacity: 0 },
          { y: 0, scale: 1, opacity: 0.92, duration: 1.7, ease: 'power2.out', delay: rock.delay }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, isLoaded]);

  // 2. Scroll-driven outward dispersion ("slowly out of the box and disappear", reversible on scroll up)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const scrubConfig = {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        invalidateOnRefresh: true,
      };

      gsap.fromTo(
        portraitScrollRef.current,
        { scale: 1, y: 0, opacity: 1 },
        { scale: 0.82, y: -90, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: scrubConfig }
      );

      gsap.fromTo(
        copyScrollRef.current,
        { x: 0, y: 0, opacity: 1 },
        {
          x: -55,
          y: -45,
          opacity: 0,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { ...scrubConfig, start: '10% top' },
        }
      );

      gsap.fromTo(
        galaxyScrollRef.current,
        { x: 0, y: 0, scale: 1, opacity: 1 },
        { x: -130, y: -100, scale: 1.2, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: scrubConfig }
      );

      gsap.fromTo(
        moonScrollRef.current,
        { x: 0, y: 0, scale: 1, opacity: 1 },
        { x: 140, y: -90, scale: 0.8, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: scrubConfig }
      );

      gsap.fromTo(
        earthBwScrollRef.current,
        { x: 0, y: 0, scale: 1, opacity: 1 },
        { x: -170, y: 40, scale: 1.08, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: scrubConfig }
      );

      HERO_DATA.rocks.forEach((rock, idx) => {
        const el = rockScrollRefs.current[idx];
        if (!el) return;
        gsap.fromTo(
          el,
          { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 },
          {
            ...rock.scrollOut,
            scale: 1.14,
            opacity: 0,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: scrubConfig,
          }
        );
      });

      gsap.fromTo(
        cometScrollRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: scrubConfig }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Subtle mouse & touch parallax on the portrait
  useEffect(() => {
    if (prefersReducedMotion) return;

    const applyParallax = (clientX, clientY) => {
      if (!portraitParallaxRef.current) return;
      const x = (clientX / window.innerWidth - 0.5) * 14;
      const y = (clientY / window.innerHeight - 0.5) * 10;
      portraitParallaxRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const handleMove = (e) => applyParallax(e.clientX, e.clientY);
    const handleTouch = (e) => {
      if (e.touches && e.touches[0]) {
        applyParallax(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleTouch);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-x-clip pt-24 pb-24 sm:pt-28 sm:pb-16"
    >
      {/* 1. Top-Left Spiral Galaxy (rotates clockwise) */}
      <div
        ref={galaxyScrollRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-6 z-[1] w-[220px] sm:left-[12%] sm:top-[6%] sm:w-[310px] lg:w-[400px]"
      >
        <div ref={galaxyIntroRef} className={prefersReducedMotion ? 'opacity-65' : 'opacity-0'}>
          <div className="hero-galaxy-mask overflow-hidden rounded-full mix-blend-screen">
            <img
              src={HERO_DATA.galaxySrc}
              alt=""
              className="galaxy-clockwise-spin h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* 2. Top-Right Crescent Moon (rotated 180deg, fixed orientation) */}
      <div
        ref={moonScrollRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-14 z-[2] w-[145px] sm:right-[-2%] sm:top-[10%] sm:w-[210px] lg:w-[270px]"
      >
        <div ref={moonIntroRef} className={prefersReducedMotion ? 'opacity-90' : 'opacity-0'}>
          <div className="hero-moon-mask overflow-hidden rounded-full mix-blend-screen">
            <img
              src={HERO_DATA.moonSrc}
              alt=""
              className="h-auto w-full rotate-180 object-contain"
            />
          </div>
        </div>
      </div>

      {/* 3. Bottom-Left B&W Earth Horizon */}
      <div
        ref={earthBwScrollRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-16 z-[3] w-[115%] max-w-[820px] sm:-bottom-12 sm:-left-12 sm:w-[78%] lg:w-[62%]"
      >
        <div ref={earthBwIntroRef} className={prefersReducedMotion ? 'opacity-90' : 'opacity-0'}>
          <div className="hero-earth-bw-mask-x">
            <div className="hero-earth-bw-mask-y mix-blend-screen">
              <img
                src={HERO_DATA.earthBwSrc}
                alt=""
                className="h-auto w-full object-cover object-left-bottom"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Five High-Detail Space Rocks (bottom-right cosmic cluster) */}
      {HERO_DATA.rocks.map((rock, idx) => (
        <div
          key={rock.id}
          ref={(el) => {
            rockScrollRefs.current[idx] = el;
          }}
          aria-hidden="true"
          className={`pointer-events-none absolute ${rock.className}`}
        >
          <div
            ref={(el) => {
              rockIntroRefs.current[idx] = el;
            }}
            className={prefersReducedMotion ? 'opacity-90' : 'opacity-0'}
          >
            <div className="hero-rock-mask overflow-hidden rounded-full mix-blend-screen">
              <img
                src={rock.src}
                alt=""
                className={`${rock.floatClass} h-auto w-full object-contain`}
              />
            </div>
          </div>
        </div>
      ))}

      {/* 5. Smaller distant Shooting Asteroid / Comet with Tail sweeping corner-to-corner */}
      <div
        ref={cometScrollRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      >
        <div
          className={`left-0 top-0 w-[86px] sm:w-[115px] lg:w-[140px] ${
            prefersReducedMotion ? 'hidden' : 'comet-corner-sweep'
          }`}
        >
          <img src={HERO_DATA.cometSrc} alt="" className="h-auto w-full object-contain" />
        </div>
      </div>

      {/* Main foreground grid: Left Typography + Right Portrait */}
      <div className="hero-landscape-grid relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        <div
          ref={copyScrollRef}
          className="hero-landscape-copy order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
        >
          <p
            className={`hero-reveal font-mono text-[11px] tracking-[0.38em] text-silver-300 sm:text-sm sm:tracking-[0.42em] ${
              prefersReducedMotion ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {HERO_DATA.name}
          </p>

          <h1
            className={`hero-reveal mt-4 font-display text-[2.15rem] font-semibold leading-[0.98] tracking-[0.06em] text-white sm:mt-5 sm:text-6xl xl:text-[4.5rem] ${
              prefersReducedMotion ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="block text-silver-gradient">BEYOND THE</span>
            <span className="mt-1 block text-white">ORDINARY.</span>
          </h1>

          <p
            className={`hero-reveal mt-4 max-w-md text-sm font-light leading-relaxed text-silver-300 sm:mt-6 sm:text-lg ${
              prefersReducedMotion ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {HERO_DATA.supporting}
          </p>

          <div
            className={`hero-reveal mt-7 flex items-center gap-5 sm:mt-10 ${
              prefersReducedMotion ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={() => onScrollDown('origin')}
              className="cinematic-btn group inline-flex min-h-[44px] items-center gap-3 rounded-full px-6 py-3 font-mono text-[11px] tracking-[0.24em]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 transition-transform duration-300 group-hover:translate-y-0.5">
                <ArrowDown className="h-3.5 w-3.5" />
              </span>
              <span>SCROLL DOWN</span>
            </button>

            <div className="hidden h-9 w-[1px] overflow-hidden bg-white/15 sm:block">
              <div className="animate-scroll-line h-full w-full bg-gradient-to-b from-transparent via-silver-200 to-transparent" />
            </div>
          </div>
        </div>

        <div className="hero-landscape-media order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <div
            ref={portraitScrollRef}
            className="hero-landscape-portrait relative w-full max-w-[260px] sm:max-w-[370px] lg:max-w-[500px]"
          >
            <div
              ref={portraitIntroRef}
              className={`relative ${prefersReducedMotion ? 'opacity-100' : 'opacity-0'}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 46% 52% at 50% 38%, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.03) 44%, rgba(0, 0, 0, 0) 74%)',
                }}
              />

              <div
                ref={portraitParallaxRef}
                className="relative transition-transform duration-200 ease-out"
              >
                <div className="portrait-mask-vertical">
                  <div className="portrait-mask-radial relative">
                    <img
                      src={HERO_DATA.portraitSrc}
                      alt="Portrait of Mayukh Dey"
                      onLoad={onPortraitLoaded}
                      onError={onPortraitLoaded}
                      className="bw-portrait-filter relative z-10 mx-auto aspect-[2/3] w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20"
                      style={{
                        background:
                          'radial-gradient(ellipse 68% 72% at 50% 41%, rgba(0,0,0,0) 44%, rgba(0,0,0,0.62) 76%, #000000 100%)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
