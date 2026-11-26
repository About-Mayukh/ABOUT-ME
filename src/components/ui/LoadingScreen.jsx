import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ isReady, prefersReducedMotion }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!isReady) return;

    const fadeDelay = prefersReducedMotion ? 50 : 650;
    const hideDelay = prefersReducedMotion ? 100 : 1200;

    const t1 = window.setTimeout(() => setFading(true), fadeDelay);
    const t2 = window.setTimeout(() => setVisible(false), hideDelay);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isReady, prefersReducedMotion]);

  if (!visible) return null;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-5">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span
            className={`absolute inset-0 rounded-full border border-white/15 ${
              prefersReducedMotion ? '' : 'animate-spin'
            }`}
            style={{ animationDuration: '5s', borderTopColor: 'rgba(147, 197, 253, 0.7)' }}
          />
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="h-9 w-9"
            aria-label="Mayukh Dey Logo"
          >
            <path
              d="M14 44V20L24 33L34 20V44"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M40 20H45.5C50.1944 20 54 23.8056 54 28.5V35.5C54 40.1944 50.1944 44 45.5 44H40V20Z"
              stroke="#93C5FD"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="font-display text-xs tracking-[0.38em] text-white/90">
            MAYUKH DEY
          </p>
          <div className="h-[1px] w-32 overflow-hidden bg-white/10">
            <div
              className={`h-full bg-gradient-to-r from-transparent via-blue-300 to-transparent transition-all duration-700 ${
                fading ? 'w-full opacity-100' : 'w-2/3 opacity-80'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
