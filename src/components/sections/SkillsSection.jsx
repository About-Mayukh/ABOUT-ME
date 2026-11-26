import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, RotateCw, CheckCircle2 } from 'lucide-react';
import { SKILLS_DATA } from '../../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function SkillLogo({ id, className = 'h-6 w-6' }) {
  switch (id) {
    case 'ms-word':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7.2 8.2L9.2 15.8L12 10.2L14.8 15.8L16.8 8.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'excel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 3V21M3 12H21" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.2" />
          <path
            d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'powerpoint':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 3V12H21" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
          <path
            d="M8.5 16V8.5H12.2C13.8 8.5 14.8 9.4 14.8 10.8C14.8 12.2 13.8 13.1 12.2 13.1H8.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.5 3.5L21 5.2V18.8L17.5 20.5L8.2 12L17.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 8.2L7.8 12L3.5 15.8"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 3.5L3.5 15.8M17.5 20.5L3.5 8.2"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.9" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.35" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.35"
          />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4L20 7.6L12 11.2L4 7.6L12 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M4 12L12 15.6L20 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 16.4L12 20L20 16.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'prompt-engineering':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3L14.1 9.2L20.5 11.5L14.1 13.8L12 20L9.9 13.8L3.5 11.5L9.9 9.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="5.5" r="1.2" fill="currentColor" />
        </svg>
      );
  }
}

export default function SkillsSection({ prefersReducedMotion }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const orbitStageRef = useRef(null);
  const detailsStageRef = useRef(null);
  const [activeSkillId, setActiveSkillId] = useState(SKILLS_DATA.items[3].id); // Default: VS Code
  const [isHolding, setIsHolding] = useState(false);

  const activeSkill =
    SKILLS_DATA.items.find((item) => item.id === activeSkillId) || SKILLS_DATA.items[0];

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const enterTrigger = {
        trigger: sectionRef.current,
        start: 'top 88%',
        end: 'top 10%',
        scrub: 0.55,
        invalidateOnRefresh: true,
      };

      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none', scrollTrigger: enterTrigger }
      );

      // Rolling circle glides prominently in from the left (linear 1:1 with scroll)
      gsap.fromTo(
        orbitStageRef.current,
        { x: -360, scale: 0.84, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: enterTrigger }
      );

      // Details panel glides prominently in from the right (linear 1:1 with scroll)
      gsap.fromTo(
        detailsStageRef.current,
        { x: 360, scale: 0.88, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: enterTrigger }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleHoldStart = (id) => {
    setActiveSkillId(id);
    setIsHolding(true);
  };

  const handleHoldEnd = () => {
    setIsHolding(false);
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-x-clip py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top section heading */}
        <div
          ref={headingRef}
          className={`max-w-2xl ${prefersReducedMotion ? 'opacity-100' : 'opacity-0'}`}
        >
          <p className="font-mono text-xs tracking-[0.3em] text-silver-400">
            {SKILLS_DATA.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.06em] text-white sm:text-5xl">
            {SKILLS_DATA.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-silver-300 sm:text-lg">
            {SKILLS_DATA.description}
          </p>
        </div>

        {/* Main interactive stage: Rolling Orbital Logos (left) + All-Details Inspector (right) */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Rolling orbital wheel of all 7 tool logos */}
          <div
            ref={orbitStageRef}
            className={`flex flex-col items-center justify-center lg:col-span-6 ${
              prefersReducedMotion ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="relative aspect-square w-[300px] sm:w-[410px] lg:w-[460px]">
              {/* Subtle concentric orbital tracks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[8%] rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[26%] rounded-full border border-dashed border-white/[0.08]"
              />

              {/* Center hub showing active logo + rolling/paused status */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="matte-card flex h-28 w-28 flex-col items-center justify-center rounded-full border-white/20 text-center shadow-[0_0_50px_rgba(255,255,255,0.06)] sm:h-36 sm:w-36">
                  <SkillLogo
                    id={activeSkill.id}
                    className="h-7 w-7 text-white transition-transform duration-300 sm:h-9 sm:w-9"
                  />
                  <span className="mt-2 font-display text-[11px] font-medium tracking-wide text-white sm:text-xs">
                    {activeSkill.name}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 font-mono text-[8px] tracking-[0.2em] text-silver-400">
                    {isHolding ? (
                      <>
                        <Pause className="h-2.5 w-2.5 text-white" />
                        <span>PAUSED</span>
                      </>
                    ) : (
                      <>
                        <RotateCw className="h-2.5 w-2.5" />
                        <span>ORBITING</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Rotating ring carrying the 7 upright logos */}
              <div
                className={`skills-orbit-ring absolute inset-0 ${
                  isHolding ? 'skills-orbit-paused' : ''
                }`}
              >
                {SKILLS_DATA.items.map((skill, idx) => {
                  const angle = (idx / SKILLS_DATA.items.length) * Math.PI * 2 - Math.PI / 2;
                  const radiusPct = 42;
                  const leftPct = 50 + radiusPct * Math.cos(angle);
                  const topPct = 50 + radiusPct * Math.sin(angle);
                  const isSelected = skill.id === activeSkillId;

                  return (
                    <div
                      key={skill.id}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="skills-orbit-item">
                        <button
                          type="button"
                          onMouseEnter={() => handleHoldStart(skill.id)}
                          onMouseLeave={handleHoldEnd}
                          onFocus={() => handleHoldStart(skill.id)}
                          onBlur={handleHoldEnd}
                          onClick={() => setActiveSkillId(skill.id)}
                          aria-label={`${skill.name} — ${skill.tag}. Hold or select for details.`}
                          aria-pressed={isSelected}
                          className={`group relative flex h-14 w-14 flex-col items-center justify-center rounded-2xl border transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-white sm:h-[68px] sm:w-[68px] ${
                            isSelected
                              ? 'scale-110 border-white/65 bg-zinc-900 text-white shadow-[0_0_28px_rgba(255,255,255,0.18)]'
                              : 'border-white/15 bg-black/90 text-silver-300 hover:scale-110 hover:border-white/55 hover:text-white'
                          }`}
                        >
                          <SkillLogo id={skill.id} className="h-5 w-5 sm:h-6 sm:w-6" />
                          <span className="mt-1 hidden font-mono text-[8px] tracking-wider text-silver-400 group-hover:text-white sm:block">
                            {skill.shortLabel || skill.name}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-silver-400">
              HOVER OR TAP ANY LOGO TO INSPECT DETAILS
            </p>
          </div>

          {/* Right: Complete All-Details Panel updating live on cursor hold */}
          <div
            ref={detailsStageRef}
            className={`lg:col-span-6 ${prefersReducedMotion ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="matte-card relative overflow-hidden rounded-3xl p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.04] text-white">
                    <SkillLogo id={activeSkill.id} className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.26em] text-silver-400">
                      {activeSkill.context}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {activeSkill.name}
                    </h3>
                  </div>
                </div>

                <span className="rounded-full border border-white/20 bg-black/60 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] text-silver-200">
                  {activeSkill.tag}
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-silver-200 sm:text-lg">
                {activeSkill.note}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.24em] text-silver-400">
                  HOW I USE IT
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeSkill.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-silver-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-silver-200" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick selector pills for keyboard / touch convenience */}
              <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {SKILLS_DATA.items.map((skill) => {
                  const selected = skill.id === activeSkillId;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onMouseEnter={() => handleHoldStart(skill.id)}
                      onMouseLeave={handleHoldEnd}
                      onClick={() => setActiveSkillId(skill.id)}
                      className={`min-h-[36px] rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                        selected
                          ? 'border-white/60 bg-white/10 text-white'
                          : 'border-white/15 bg-black/60 text-silver-400 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
