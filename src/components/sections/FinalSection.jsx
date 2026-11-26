import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_DATA, FINAL_DATA, HERO_DATA } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_ICONS = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export default function FinalSection({ onBackToTop, prefersReducedMotion }) {
  const sectionRef = useRef(null);
  const textZoomRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Continuous linear zoom-out strictly on the heading & supporting text until centered
      gsap.fromTo(
        textZoomRef.current,
        { scale: 2.35, y: -26, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: textZoomRef.current,
            start: 'top 98%',
            end: 'top 34%',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <footer
      id="journey"
      ref={sectionRef}
      className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-black pt-24 pb-24 sm:pb-20"
    >
      {/* Original Earth photograph floating in darkness strictly inside FinalSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="relative flex items-center justify-center opacity-60">
          <div
            className="absolute -inset-10 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(186, 206, 232, 0.11) 0%, rgba(0, 0, 0, 0) 70%)',
            }}
          />
          <div className="earth-clockwise-spin h-[340px] w-[340px] sm:h-[520px] sm:w-[520px] lg:h-[680px] lg:w-[680px]">
            <div className="earth-mask-feathered h-full w-full overflow-hidden rounded-full bg-black">
              <img
                src={HERO_DATA.earthSrc}
                alt=""
                className="h-full w-full scale-[1.09] object-cover object-center"
              />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-black" />
      </div>

      {/* Center narrative over the rotating Earth */}
      <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <div
          aria-hidden="true"
          className="mb-8 h-px w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent"
        />

        {/* Only the text zooms out smoothly on scroll */}
        <div
          ref={textZoomRef}
          className={prefersReducedMotion ? 'opacity-100' : 'opacity-0'}
        >
          <h2 className="font-display text-3xl font-semibold tracking-[0.14em] text-white sm:text-5xl lg:text-6xl">
            {FINAL_DATA.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-silver-200 sm:text-lg">
            {FINAL_DATA.supporting}
          </p>
        </div>

        <div className="mt-12">
          <button
            type="button"
            onClick={onBackToTop}
            className="cinematic-btn group inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-mono text-[11px] tracking-[0.24em]"
          >
            <span>{FINAL_DATA.cta}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Bottom footer bar */}
      <div className="relative z-10 mx-auto mt-20 w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.24em] text-silver-400 sm:justify-start">
            <span className="text-white/90">{FINAL_DATA.copyright}</span>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <span>{FINAL_DATA.footerNote}</span>
          </div>

          <div className="flex items-center gap-3">
            {CONTACT_DATA.links.map((item) => {
              const Icon = FOOTER_ICONS[item.id] || Mail;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.platform}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-silver-300 transition-colors hover:border-white/50 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
