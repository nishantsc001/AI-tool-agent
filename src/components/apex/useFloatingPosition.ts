'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export interface FloatingCoords {
  left: number;
  top: number;
}

export interface FloatingPositionState {
  coords: FloatingCoords | null;
  isRightHalf: boolean;
  isBottomHalf: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

interface CandidateZone {
  id: string;
  compute: (vw: number, vh: number, cw: number, ch: number) => FloatingCoords;
}

const DESKTOP_ZONES: CandidateZone[] = [
  {
    id: 'bottom-right',
    compute: (vw, vh, cw, ch) => ({ left: vw - cw - 24, top: vh - ch - 24 }),
  },
  {
    id: 'bottom-left',
    compute: (_vw, vh, _cw, ch) => ({ left: 24, top: vh - ch - 24 }),
  },
  {
    id: 'mid-right',
    compute: (vw, vh, cw, ch) => ({ left: vw - cw - 24, top: Math.round(vh * 0.56 - ch / 2) }),
  },
  {
    id: 'mid-left',
    compute: (_vw, vh, _cw, ch) => ({ left: 24, top: Math.round(vh * 0.58 - ch / 2) }),
  },
  {
    id: 'upper-right',
    compute: (vw, _vh, cw) => ({ left: vw - cw - 24, top: 96 }),
  },
];

const MOBILE_ZONES: CandidateZone[] = [
  {
    id: 'mobile-bottom-right',
    compute: (vw, vh, cw, ch) => ({ left: vw - cw - 16, top: vh - ch - 18 }),
  },
  {
    id: 'mobile-bottom-left',
    compute: (_vw, vh, _cw, ch) => ({ left: 16, top: vh - ch - 18 }),
  },
];

function clampCoords(
  coords: FloatingCoords,
  vw: number,
  vh: number,
  cw: number,
  ch: number,
  isMobile: boolean
): FloatingCoords {
  const margin = isMobile ? 14 : 20;
  const topSafe = isMobile ? 76 : 88;
  const maxLeft = Math.max(margin, vw - cw - margin);
  const maxTop = Math.max(topSafe, vh - ch - margin);

  return {
    left: Math.min(Math.max(coords.left, margin), maxLeft),
    top: Math.min(Math.max(coords.top, topSafe), maxTop),
  };
}

function rectsOverlap(
  a: { left: number; top: number; right: number; bottom: number },
  b: DOMRect
): boolean {
  const pad = 8;
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  );
}

function hasImportantCollision(
  candidate: FloatingCoords,
  cw: number,
  ch: number,
  vw: number,
  vh: number
): boolean {
  if (typeof document === 'undefined') return false;
  const targetRect = {
    left: candidate.left,
    top: candidate.top,
    right: candidate.left + cw,
    bottom: candidate.top + ch,
  };

  const selectors = 'header, nav, h1, h2, form, input, textarea, button, a';
  const nodes = document.querySelectorAll(selectors);

  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i] as HTMLElement;
    if (el.closest('[data-apex-assistant="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    // Only check elements currently visible within the viewport
    if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
    if (rectsOverlap(targetRect, r)) {
      return true;
    }
  }
  return false;
}

/**
 * Isolated viewport-safe roaming position engine for the APEX floating capsule.
 * Supports smooth periodic transitions (12-20s), pause on interaction, collision avoidance,
 * and strict viewport clamping for desktop and mobile.
 */
export function useFloatingPosition({
  capsuleWidth = 128,
  capsuleHeight = 46,
  paused = false,
}: {
  capsuleWidth?: number;
  capsuleHeight?: number;
  paused?: boolean;
}): FloatingPositionState {
  const [zoneIndex, setZoneIndex] = useState(0);
  const [coords, setCoords] = useState<FloatingCoords | null>(null);
  const [viewport, setViewport] = useState({ vw: 1280, vh: 800 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const zoneIndexRef = useRef(0);

  const isMobile = viewport.vw < 768;

  // Track reduced-motion user preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const resolveCoordsForZone = useCallback(
    (idx: number, vw: number, vh: number) => {
      const mobile = vw < 768;
      const zones = mobile ? MOBILE_ZONES : DESKTOP_ZONES;
      const safeIdx = idx % zones.length;
      return clampCoords(
        zones[safeIdx].compute(vw, vh, capsuleWidth, capsuleHeight),
        vw,
        vh,
        capsuleWidth,
        capsuleHeight,
        mobile
      );
    },
    [capsuleWidth, capsuleHeight]
  );

  // Sync on initial mount and window resize
  useEffect(() => {
    const updateViewport = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setViewport({ vw, vh });
      setCoords(resolveCoordsForZone(zoneIndexRef.current, vw, vh));
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => window.removeEventListener('resize', updateViewport);
  }, [resolveCoordsForZone]);

  // Smooth autonomous transitions every 13-18 seconds when not paused or reduced-motion
  useEffect(() => {
    if (paused || reducedMotion) return;

    const delayMs = 13500 + Math.floor(Math.random() * 4500);
    const timer = setTimeout(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const zones = vw < 768 ? MOBILE_ZONES : DESKTOP_ZONES;

      let chosenIdx = (zoneIndexRef.current + 1) % zones.length;
      for (let offset = 1; offset <= zones.length; offset++) {
        const candidateIdx = (zoneIndexRef.current + offset) % zones.length;
        const candidate = resolveCoordsForZone(candidateIdx, vw, vh);
        if (!hasImportantCollision(candidate, capsuleWidth, capsuleHeight, vw, vh)) {
          chosenIdx = candidateIdx;
          break;
        }
      }

      zoneIndexRef.current = chosenIdx;
      setZoneIndex(chosenIdx);
      setCoords(resolveCoordsForZone(chosenIdx, vw, vh));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [zoneIndex, paused, reducedMotion, resolveCoordsForZone, capsuleWidth, capsuleHeight]);

  const resolvedCoords =
    coords || resolveCoordsForZone(0, viewport.vw, viewport.vh);

  return {
    coords: coords ? resolvedCoords : null,
    isRightHalf: resolvedCoords.left + capsuleWidth / 2 >= viewport.vw / 2,
    isBottomHalf: resolvedCoords.top + capsuleHeight / 2 >= viewport.vh / 2,
    isMobile,
    reducedMotion,
  };
}
