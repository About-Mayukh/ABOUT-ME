import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioController({ isSupported, isMuted, onToggleMute }) {
  if (!isSupported) return null;

  return (
    <aside
      aria-label="Sound Mute Toggle"
      className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
    >
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute background sound' : 'Mute background sound'}
        aria-pressed={isMuted}
        title={isMuted ? 'Unmute sound' : 'Mute sound'}
        className="matte-card matte-card-interactive flex h-11 w-11 items-center justify-center rounded-full border-white/25 text-white shadow-[0_12px_32px_rgba(0,0,0,0.8)] focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4 text-silver-400" strokeWidth={1.7} />
        ) : (
          <Volume2 className="h-4 w-4 text-white" strokeWidth={1.7} />
        )}
      </button>
    </aside>
  );
}
