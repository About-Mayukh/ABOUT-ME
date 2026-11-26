import { useEffect, useState } from 'react';

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function detectLowPower() {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency;
  const memory = navigator.deviceMemory;
  const saveData = navigator.connection?.saveData;
  if (saveData) return true;
  if (typeof memory === 'number' && memory <= 2) return true;
  if (typeof cores === 'number' && cores <= 2) return true;
  return false;
}

export function useDeviceCapabilities() {
  const [state, setState] = useState(() => ({
    prefersReducedMotion:
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    supportsWebGL: detectWebGL(),
    isLowPower: detectLowPower(),
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setState((prev) => ({
        ...prev,
        prefersReducedMotion: motionQuery.matches,
        isMobile: window.innerWidth < 768,
      }));
    };

    update();
    motionQuery.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const canRenderWebGL = state.supportsWebGL && !state.prefersReducedMotion && !state.isLowPower;

  return {
    ...state,
    enableFull3D: canRenderWebGL && !state.isMobile,
    enableLite3D: canRenderWebGL && state.isMobile,
  };
}
