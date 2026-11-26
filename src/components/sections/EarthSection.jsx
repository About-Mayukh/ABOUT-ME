import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_DATA } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function EarthSection({ prefersReducedMotion }) {
  const sectionRef = useRef(null);
  const approachRef = useRef(null);
  const planetMotionRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Phase A (before pinning): Smoothly enter as user scrolls down from Origin -> Earth
      gsap.fromTo(
        approachRef.current,
        { opacity: 0.2, scale: 0.86, y: 64 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );

      // Phase B (pinned showcase): Rotate clockwise & scale, then cleanly exit out of view
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        planetMotionRef.current,
        { scale: 1, y: 0, opacity: 1, rotation: 0 },
        { scale: 1.1, y: 0, opacity: 1, rotation: 28, duration: 0.6, ease: 'none' }
      )
        .fromTo(
          captionRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
          0.05
        )
        .to(
          captionRef.current,
          { y: -24, opacity: 0, duration: 0.25, ease: 'power2.in' },
          0.68
        )
        .to(
          planetMotionRef.current,
          {
            scale: 0.78,
            y: -130,
            opacity: 0,
            rotation: 56,
            duration: 0.4,
            ease: 'power2.in',
          },
          0.6
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="earth-orbit"
      ref={sectionRef}
      aria-label="Earth from Space"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black py-20"
    >
      {/* Approach wrapper (scrolls smoothly into view from Origin) */}
      <div ref={approachRef} className="relative flex items-center justify-center">
        {/* Pinned motion wrapper (rotates & scales during pin, exits cleanly before Skills) */}
        <div
          ref={planetMotionRef}
          className="relative flex items-center justify-center"
        >
          {/* Subtle natural atmospheric glow — soft, not neon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(186, 206, 232, 0.14) 0%, rgba(186, 206, 232, 0.04) 48%, rgba(0, 0, 0, 0) 72%)',
            }}
          />

          {/* Continuous smooth clockwise planetary rotation */}
          <div className="earth-clockwise-spin relative h-[300px] w-[300px] sm:h-[440px] sm:w-[440px] lg:h-[580px] lg:w-[580px]">
            <div className="earth-mask-feathered h-full w-full overflow-hidden rounded-full bg-black">
              <img
                src={HERO_DATA.earthSrc}
                alt="Earth photographed from space"
                className="h-full w-full scale-[1.09] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Minimal caption overlay centered softly */}
      <div
        ref={captionRef}
        className="pointer-events-none absolute inset-x-0 bottom-24 z-10 mx-auto max-w-xl px-6 text-center sm:bottom-16"
      >
        <p className="font-mono text-[10px] tracking-[0.34em] text-silver-400">
          ORBITAL PERSPECTIVE
        </p>
        <p className="mt-2 font-display text-lg font-medium tracking-[0.08em] text-silver-100 sm:text-xl">
          From a quiet village to a world without edges.
        </p>
      </div>
    </section>
  );
}
