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
  side: 'left' | 'right';
  band: 'top' | 'mid' | 'bottom';
  compute: (vw: number, vh: number, cw: number, ch: number) => FloatingCoords;
}

const DESKTOP_ZONES: CandidateZone[] = [
  {
    id: 'bottom-right',
    side: 'right',
    band: 'bottom',
    compute: (vw, vh, cw, ch) => ({ left: vw - cw - 24, top: vh - ch - 24 }),
  },
  {
    id: 'bottom-left',
    side: 'left',
    band: 'bottom',
    compute: (_vw, vh, _cw, ch) => ({ left: 24, top: vh - ch - 24 }),
  },
  {
    id: 'upper-left',
    side: 'left',
    band: 'top',
    compute: (_vw, _vh, _cw) => ({ left: 24, top: 96 }),
  },
  {
    id: 'upper-right',
    side: 'right',
    band: 'top',
    compute: (vw, _vh, cw) => ({ left: vw - cw - 24, top: 96 }),
  },
  {
    id: 'mid-right',
    side: 'right',
    band: 'mid',
    compute: (vw, vh, cw, ch) => ({ left: vw - cw - 24, top: Math.round(vh * 0.56 - ch / 2) }),
  },
  {
    id: 'mid-left',
    side: 'left',
    band: 'mid',
    compute: (_vw, vh, _cw, ch) => ({ left: 24, top: Math.round(vh * 0.56 - ch / 2) }),
  },
];

const MOBILE_ZONES: CandidateZone[] = [
  {
    id: 'mobile-bottom-right',
    side: 'right',
    band: 'bottom',
    compute: (vw, vh, cw, ch) => ({ left: vw - cw - 14, top: vh - ch - 16 }),
  },
  {
    id: 'mobile-bottom-left',
    side: 'left',
    band: 'bottom',
    compute: (_vw, vh, _cw, ch) => ({ left: 14, top: vh - ch - 16 }),
  },
  {
    id: 'mobile-mid-left',
    side: 'left',
    band: 'mid',
    compute: (_vw, vh, _cw, ch) => ({ left: 14, top: Math.round(vh * 0.42 - ch / 2) }),
  },
  {
    id: 'mobile-mid-right',
    side: 'right',
    band: 'mid',
    compute: (vw, vh, cw, ch) => ({ left: vw - cw - 14, top: Math.round(vh * 0.42 - ch / 2) }),
  },
  {
    id: 'mobile-top-left',
    side: 'left',
    band: 'top',
    compute: (_vw, _vh, _cw) => ({ left: 14, top: 82 }),
  },
  {
    id: 'mobile-top-right',
    side: 'right',
    band: 'top',
    compute: (vw, _vh, cw) => ({ left: vw - cw - 14, top: 82 }),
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
  const margin = isMobile ? 12 : 20;
  const topSafe = isMobile ? 76 : 88;
  const maxLeft = Math.max(margin, vw - cw - margin);
  const maxTop = Math.max(topSafe, vh - ch - margin);

  return {
    left: Math.min(Math.max(coords.left, margin), maxLeft),
    top: Math.min(Math.max(coords.top, topSafe), maxTop),
  };
}

/**
 * Computes weighted pixel overlap between a candidate capsule rect and important
 * interactive, heading, or text elements in the viewport so APEX avoids covering content.
 */
function measureCollisionScore(
  candidate: FloatingCoords,
  cw: number,
  ch: number,
  vw: number,
  vh: number
): number {
  if (typeof document === 'undefined') return 0;

  const pad = 10;
  const aLeft = candidate.left - pad;
  const aTop = candidate.top - pad;
  const aRight = candidate.left + cw + pad;
  const aBottom = candidate.top + ch + pad;

  const selectors =
    'header, nav, h1, h2, h3, h4, p, li, label, span, form, input, textarea, select, button, a, footer, main div';
  const nodes = document.querySelectorAll(selectors);

  let totalScore = 0;

  for (let i = 0; i < nodes.length; i++) {
    const el = nodes[i] as HTMLElement;
    if (el.closest('[data-apex-assistant="true"]')) continue;
    if (el.closest('[aria-hidden="true"]')) continue;

    const tag = el.tagName;
    // Skip container divs; only evaluate leaf text divs (e.g. stat numbers like "0" or "24 / 7")
    if (tag === 'DIV') {
      if (el.children.length > 0 || !el.textContent?.trim()) continue;
    }

    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.width > vw * 0.94 && r.height > vh * 0.5) continue;
    if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;

    const overlapW = Math.min(aRight, r.right) - Math.max(aLeft, r.left);
    const overlapH = Math.min(aBottom, r.bottom) - Math.max(aTop, r.top);

    if (overlapW > 0 && overlapH > 0) {
      const area = overlapW * overlapH;
      const weight =
        tag === 'FORM' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'H1' || tag === 'H2'
          ? 4
          : tag === 'HEADER' || tag === 'NAV' || tag === 'FOOTER' || tag === 'A'
          ? 3
          : 2;
      totalScore += 5000 + area * weight;
    }
  }

  return totalScore;
}

/**
 * Isolated viewport-safe roaming & scroll-reactive position engine for the APEX capsule.
 * - Moves smoothly left<->right and bottom<->top as visitors scroll without obscuring content.
 * - Also drifts calmly every 13.5-18s while idle.
 * - Pauses on hover, focus, or active chat, and honors prefers-reduced-motion.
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
  const lastScrollYRef = useRef(0);
  const lastMoveTimeRef = useRef(0);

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
      const safeIdx = ((idx % zones.length) + zones.length) % zones.length;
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

  const pickBestNextZone = useCallback(
    (vw: number, vh: number, preferAxisFlip: boolean) => {
      const mobile = vw < 768;
      const zones = mobile ? MOBILE_ZONES : DESKTOP_ZONES;
      const currentIdx = zoneIndexRef.current % zones.length;
      const currentZone = zones[currentIdx];

      let bestIdx = (currentIdx + 1) % zones.length;
      let bestRank = Number.POSITIVE_INFINITY;

      for (let offset = 1; offset <= zones.length; offset++) {
        const candidateIdx = (currentIdx + offset) % zones.length;
        // Skip staying put unless everything else overlaps heavily
        if (candidateIdx === currentIdx) continue;

        const z = zones[candidateIdx];
        const candidateCoords = resolveCoordsForZone(candidateIdx, vw, vh);
        const collision = measureCollisionScore(candidateCoords, capsuleWidth, capsuleHeight, vw, vh);

        // Reward switching horizontal side (left <-> right) and vertical band (bottom <-> top)
        // among unobstructed candidates without ever outranking zero-collision positions.
        let directionalPenalty = 0;
        if (preferAxisFlip) {
          if (z.side === currentZone.side) directionalPenalty += 120;
          if (z.band === currentZone.band) directionalPenalty += 80;
        }

        const rank = collision + directionalPenalty;
        if (rank < bestRank) {
          bestRank = rank;
          bestIdx = candidateIdx;
        }
      }

      return bestIdx;
    },
    [capsuleWidth, capsuleHeight, resolveCoordsForZone]
  );

  // Sync on initial mount and window resize
  useEffect(() => {
    const updateViewport = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setViewport({ vw, vh });
      lastScrollYRef.current = window.scrollY;
      setCoords(resolveCoordsForZone(zoneIndexRef.current, vw, vh));
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => window.removeEventListener('resize', updateViewport);
  }, [resolveCoordsForZone]);

  // Scroll-reactive smart repositioning: shifts left<->right or bottom<->top on scroll
  // and immediately escapes if scrolled page content comes underneath the capsule.
  useEffect(() => {
    if (paused || reducedMotion) return;

    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const evaluateScrollMove = (isSettled: boolean) => {
      const now = Date.now();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const currentScrollY = window.scrollY;
      const scrollDelta = Math.abs(currentScrollY - lastScrollYRef.current);

      const currentCoords = resolveCoordsForZone(zoneIndexRef.current, vw, vh);
      const currentCollision = measureCollisionScore(
        currentCoords,
        capsuleWidth,
        capsuleHeight,
        vw,
        vh
      );

      // Move if scrolled significantly (~220px), settled after scrolling >=110px,
      // or if newly scrolled content now collides underneath the capsule (>=40px scroll).
      const shouldRelocate =
        scrollDelta >= 220 ||
        (isSettled && scrollDelta >= 110) ||
        (scrollDelta >= 40 && currentCollision > 1200);

      if (!shouldRelocate) return;
      if (now - lastMoveTimeRef.current < 850 && currentCollision <= 1200) return;

      const nextIdx = pickBestNextZone(vw, vh, true);
      lastScrollYRef.current = currentScrollY;
      lastMoveTimeRef.current = now;
      zoneIndexRef.current = nextIdx;
      setZoneIndex(nextIdx);
      setCoords(resolveCoordsForZone(nextIdx, vw, vh));
    };

    const handleScroll = () => {
      evaluateScrollMove(false);
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => evaluateScrollMove(true), 180);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, [paused, reducedMotion, resolveCoordsForZone, pickBestNextZone, capsuleWidth, capsuleHeight]);

  // Calm autonomous drift every 13.5-18s while visitor is reading without scrolling
  useEffect(() => {
    if (paused || reducedMotion) return;

    const delayMs = 13500 + Math.floor(Math.random() * 4500);
    const timer = setTimeout(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nextIdx = pickBestNextZone(vw, vh, true);

      lastMoveTimeRef.current = Date.now();
      zoneIndexRef.current = nextIdx;
      setZoneIndex(nextIdx);
      setCoords(resolveCoordsForZone(nextIdx, vw, vh));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [zoneIndex, paused, reducedMotion, resolveCoordsForZone, pickBestNextZone]);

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
