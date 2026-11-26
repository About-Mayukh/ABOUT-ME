import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/portfolio';

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/[0.06] bg-black/55 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-300 rounded"
        >
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="h-7 w-7 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <path
              d="M14 44V20L24 33L34 20V44"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M40 20H45.5C50.1944 20 54 23.8056 54 28.5V35.5C54 40.1944 50.1944 44 45.5 44H40V20Z"
              stroke="#93C5FD"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-xs font-medium tracking-[0.28em] text-white sm:text-sm">
            MAYUKH DEY
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative py-1 font-mono text-[11px] tracking-[0.22em] transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-silver-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-white transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex items-center justify-between py-2 font-mono text-xs tracking-[0.24em] ${
                      isActive ? 'text-white' : 'text-silver-400'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-blue-400' : 'bg-white/15'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
