import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { CONTACT_DATA } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const CONTACT_ICONS = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

// Alternating directions requested: GitHub from left, LinkedIn from right, Email from left
const SLIDE_DIRECTIONS = [-320, 320, -320];

export default function ContactSection({ prefersReducedMotion }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'top 30%',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        }
      );

      CONTACT_DATA.links.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;

        const fromX = SLIDE_DIRECTIONS[idx] ?? -320;
        const startOffset = 95 - idx * 4;
        const endOffset = 50 - idx * 5;

        gsap.fromTo(
          el,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: `top ${startOffset}%`,
              end: `top ${endOffset}%`,
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-[85vh] items-center overflow-x-clip py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left editorial heading */}
          <div
            ref={headerRef}
            className={`lg:col-span-5 ${prefersReducedMotion ? 'opacity-100' : 'opacity-0'}`}
          >
            <p className="font-mono text-xs tracking-[0.3em] text-silver-400">
              {CONTACT_DATA.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.06em] text-white sm:text-5xl">
              {CONTACT_DATA.heading}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-silver-300 sm:text-lg">
              {CONTACT_DATA.supporting}
            </p>
          </div>

          {/* Right: Staggered alternating contact cards (Left -> Right -> Left on scroll) */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            {CONTACT_DATA.links.map((item, idx) => {
              const Icon = CONTACT_ICONS[item.id] || Mail;
              const isRightAligned = idx === 1;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`flex w-full ${
                    isRightAligned ? 'sm:justify-end' : 'sm:justify-start'
                  } ${prefersReducedMotion ? 'opacity-100' : 'opacity-0'}`}
                >
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="matte-card matte-card-interactive group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl p-5 sm:w-[88%] sm:p-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60 hover:-translate-y-0.5"
                  >
                    {/* Subtle directional accent edge */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-4 w-[2px] rounded-full bg-white/15 transition-colors duration-300 group-hover:bg-white/70 ${
                        isRightAligned ? 'right-0' : 'left-0'
                      }`}
                    />

                    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] text-white transition-all duration-300 group-hover:scale-105 group-hover:border-white/50">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] tracking-[0.22em] text-silver-500">
                            0{idx + 1}
                          </span>
                          <span aria-hidden="true" className="text-white/20">
                            /
                          </span>
                          <p className="font-mono text-[10px] tracking-[0.26em] text-silver-400">
                            {item.platform}
                          </p>
                        </div>

                        <p className="mt-1 font-display text-sm font-medium text-white sm:text-lg">
                          {item.id === 'email' ? (
                            <>
                              mayukhdey9920.apple
                              <wbr />
                              @gmail.com
                            </>
                          ) : (
                            item.value
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden font-mono text-[10px] tracking-[0.2em] text-silver-400 transition-colors group-hover:text-white sm:inline">
                        {item.cta.toUpperCase()}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-silver-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white/60 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
