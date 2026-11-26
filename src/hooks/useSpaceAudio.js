import { useCallback, useEffect, useRef, useState } from 'react';

const MUTE_STORAGE_KEY = 'mayukh_portfolio_audio_muted';
const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/space-theme.mp3`;
const TARGET_VOLUME = 0.55;

function readSessionBool(key, fallback) {
  try {
    const val = sessionStorage.getItem(key);
    return val === null ? fallback : val === 'true';
  } catch {
    return fallback;
  }
}

export function useSpaceAudio() {
  const audioRef = useRef(null);
  const fadeRafRef = useRef(null);
  const [isSupported] = useState(() => typeof window !== 'undefined' && typeof Audio !== 'undefined');
  const [isMuted, setIsMuted] = useState(() => readSessionBool(MUTE_STORAGE_KEY, false));
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const fadeVolume = useCallback((toVolume, durationMs = 700, onComplete) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }

    const fromVolume = audio.volume;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      audio.volume = Math.min(1, Math.max(0, fromVolume + (toVolume - fromVolume) * t));
      if (t < 1) {
        fadeRafRef.current = window.requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
        if (onComplete) onComplete();
      }
    };

    fadeRafRef.current = window.requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    if (!isSupported) return undefined;

    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audio.muted = isMutedRef.current;
    audioRef.current = audio;

    const tryAutoplay = async () => {
      if (!audioRef.current || isMutedRef.current) return false;
      try {
        audioRef.current.muted = false;
        await audioRef.current.play();
        fadeVolume(TARGET_VOLUME, 900);
        return true;
      } catch {
        return false;
      }
    };

    // Attempt autoplay immediately when website opens
    tryAutoplay();

    // If browser blocks unmuted autoplay on load, unlock seamlessly on first interaction
    const unlockEvents = ['pointerdown', 'touchstart', 'keydown', 'click'];
    const handleUnlock = async () => {
      if (!audioRef.current || isMutedRef.current) return;
      const started = await tryAutoplay();
      if (started) {
        unlockEvents.forEach((evt) => window.removeEventListener(evt, handleUnlock));
      }
    };

    unlockEvents.forEach((evt) =>
      window.addEventListener(evt, handleUnlock, { passive: true })
    );

    const handleVisibilityChange = () => {
      const el = audioRef.current;
      if (!el) return;
      if (document.hidden) {
        fadeVolume(0, 350, () => el.pause());
      } else if (!isMutedRef.current) {
        el.play()
          .then(() => fadeVolume(TARGET_VOLUME, 700))
          .catch(() => {});
      }
    };

    const handlePageHide = () => {
      audioRef.current?.pause();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      unlockEvents.forEach((evt) => window.removeEventListener(evt, handleUnlock));
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      if (fadeRafRef.current) window.cancelAnimationFrame(fadeRafRef.current);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [isSupported, fadeVolume]);

  const toggleMute = useCallback(async () => {
    const nextMuted = !isMutedRef.current;
    setIsMuted(nextMuted);
    isMutedRef.current = nextMuted;

    try {
      sessionStorage.setItem(MUTE_STORAGE_KEY, String(nextMuted));
    } catch {
      // Ignore storage errors
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (nextMuted) {
      fadeVolume(0, 350, () => {
        audio.muted = true;
      });
    } else {
      audio.muted = false;
      try {
        if (audio.paused) {
          await audio.play();
        }
        fadeVolume(TARGET_VOLUME, 650);
      } catch {
        // Browser may require gesture; click handler itself is a gesture
      }
    }
  }, [fadeVolume]);

  return {
    isSupported,
    isMuted,
    toggleMute,
  };
}
