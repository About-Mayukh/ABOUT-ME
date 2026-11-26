import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { ORIGIN_DATA } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function OriginSection({ prefersReducedMotion }) {
  const sectionRef = useRef(null);

  // Inner entrance refs (scrubbed in as user scrolls into Origin)
  const leftEnterRef = useRef(null);
  const centerEnterRef = useRef(null);
  const rightEnterRef = useRef(null);

  // Outer exit refs (scrubbed out as user scrolls past Origin toward Earth)
  const leftExitRef = useRef(null);
  const centerExitRef = useRef(null);
  const rightExitRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const enterTrigger = {
        trigger: sectionRef.current,
        start: 'top 92%',
        end: 'top 25%',
        scrub: 0.65,
        invalidateOnRefresh: true,
      };

      const exitTrigger = {
        trigger: sectionRef.current,
        start: 'bottom 70%',
        end: 'bottom top',
        scrub: 0.65,
        invalidateOnRefresh: true,
      };

      // 1. Appear with scrolling into #origin
      gsap.fromTo(
        leftEnterRef.current,
        { x: -85, scale: 0.94, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: enterTrigger }
      );

      gsap.fromTo(
        centerEnterRef.current,
        { y: 42, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none', scrollTrigger: enterTrigger }
      );

      gsap.fromTo(
        rightEnterRef.current,
        { x: 85, scale: 0.94, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: enterTrigger }
      );

      // 2. Disappear with scrolling out of #origin (reversible on scroll up)
      gsap.fromTo(
        leftExitRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: -110, scale: 0.92, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: exitTrigger }
      );

      gsap.fromTo(
        centerExitRef.current,
        { y: 0, opacity: 1 },
        { y: -48, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: exitTrigger }
      );

      gsap.fromTo(
        rightExitRef.current,
        { x: 0, scale: 1, opacity: 1 },
        { x: 110, scale: 0.92, opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: exitTrigger }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-x-clip py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left: Bankura rural temple & West Bengal map */}
          <div ref={leftExitRef} className="min-w-0 lg:col-span-5">
            <div ref={leftEnterRef} className={prefersReducedMotion ? 'opacity-100' : 'opacity-0'}>
              <div className="space-float-wave-a">
                <div className="origin-mask-x">
                  <div className="origin-mask-y overflow-hidden mix-blend-screen">
                    <img
                      src={ORIGIN_DATA.bankuraSrc}
                      alt="Tajpur, Bankura heritage landscape with West Bengal map highlight"
                      className="h-auto w-full scale-[1.04] object-cover grayscale contrast-110"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Origin narrative */}
          <div ref={centerExitRef} className="min-w-0 text-left lg:col-span-4 lg:px-2">
            <div ref={centerEnterRef} className={prefersReducedMotion ? 'opacity-100' : 'opacity-0'}>
              <p className="font-mono text-xs tracking-[0.3em] text-silver-400">
                {ORIGIN_DATA.eyebrow}
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.06em] text-white sm:text-4xl xl:text-[2.75rem]">
                {ORIGIN_DATA.heading}
              </h2>

              <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/70 px-4 py-2">
                <MapPin className="h-4 w-4 text-silver-200" />
                <span className="font-mono text-xs tracking-[0.22em] text-white">
                  {ORIGIN_DATA.location}
                </span>
              </div>

              <p className="mt-5 text-base font-normal leading-relaxed text-silver-200 sm:text-lg">
                {ORIGIN_DATA.description}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-silver-400">
                {ORIGIN_DATA.narrative}
              </p>
            </div>
          </div>

          {/* Right: Kolkata Victoria Memorial night reflection */}
          <div ref={rightExitRef} className="min-w-0 lg:col-span-3">
            <div ref={rightEnterRef} className={prefersReducedMotion ? 'opacity-100' : 'opacity-0'}>
              <div className="space-float-wave-b">
                <div className="origin-mask-x">
                  <div className="origin-mask-y overflow-hidden mix-blend-screen">
                    <img
                      src={ORIGIN_DATA.kolkataSrc}
                      alt="Kolkata Victoria Memorial under night stars"
                      className="h-auto w-full scale-[1.06] object-cover grayscale contrast-110"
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
