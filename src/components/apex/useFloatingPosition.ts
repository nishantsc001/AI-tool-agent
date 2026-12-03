'use client';

import { useState, useEffect, useCallback } from 'react';

export type AssistantContextZone = 'pricing' | 'demo' | 'estimator' | 'contact' | null;

export interface FloatingCoords {
  left: number;
  top: number;
}

export interface FloatingPositionState {
  coords: FloatingCoords | null;
  activeContext: AssistantContextZone;
  isRightHalf: boolean;
  isBottomHalf: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

function clampCoords(
  coords: FloatingCoords,
  vw: number,
  vh: number,
  cw: number,
  ch: number,
  isMobile: boolean
): FloatingCoords {
  const margin = isMobile ? 16 : 24;
  const topSafe = isMobile ? 76 : 88;
  const maxLeft = Math.max(margin, vw - cw - margin);
  const maxTop = Math.max(topSafe, vh - ch - margin);

  return {
    left: Math.min(Math.max(coords.left, margin), maxLeft),
    top: Math.min(Math.max(coords.top, topSafe), maxTop),
  };
}

/**
 * Measures pixel overlap against interactive, heading, and leaf text elements
 * so the icon stays completely clear of website content.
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
    if (tag === 'DIV' && (el.children.length > 0 || !el.textContent?.trim())) {
      continue;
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

function classifyElementContext(el: Element): AssistantContextZone {
  const attr = el.getAttribute('data-apex-context');
  if (attr === 'pricing' || attr === 'demo' || attr === 'estimator' || attr === 'contact') {
    return attr;
  }
  if (el.id === 'pricing') return 'pricing';
  if (el.id === 'live-demo') return 'demo';
  if (el.id === 'estimator') return 'estimator';
  if (el.id === 'contact') return 'contact';
  return null;
}

/**
 * Contextual viewport-safe position engine for the floating logo button.
 * - Rests calmly at the bottom-right corner by default (zero distracting roaming).
 * - Only moves cleanly near relevant sections (pricing, live demo, estimator, contact)
 *   when the visitor reaches them, avoiding overlap with visible content.
 */
export function useFloatingPosition({
  capsuleWidth = 56,
  capsuleHeight = 56,
  paused = false,
}: {
  capsuleWidth?: number;
  capsuleHeight?: number;
  paused?: boolean;
}): FloatingPositionState {
  const [coords, setCoords] = useState<FloatingCoords | null>(null);
  const [activeContext, setActiveContext] = useState<AssistantContextZone>(null);
  const [viewport, setViewport] = useState({ vw: 1280, vh: 800 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const isMobile = viewport.vw < 768;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const computeContextualPlacement = useCallback(() => {
    if (typeof window === 'undefined') return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 768;
    setViewport({ vw, vh });

    const margin = mobile ? 16 : 24;
    const defaultRest = clampCoords(
      { left: vw - capsuleWidth - margin, top: vh - capsuleHeight - margin },
      vw,
      vh,
      capsuleWidth,
      capsuleHeight,
      mobile
    );

    if (reducedMotion) {
      setActiveContext(null);
      setCoords(defaultRest);
      return;
    }

    // Check high-intent segments currently centered in the viewport
    const targets = document.querySelectorAll(
      '#pricing, #live-demo, #estimator, #contact, [data-apex-context]'
    );

    let activeEl: Element | null = null;
    let detectedZone: AssistantContextZone = null;
    const focalCenter = vh * 0.52;
    let bestCenterDist = Number.POSITIVE_INFINITY;

    for (let i = 0; i < targets.length; i++) {
      const el = targets[i];
      const rect = el.getBoundingClientRect();
      // Only consider active if section occupies the focal area of the viewport
      if (rect.top < vh * 0.68 && rect.bottom > vh * 0.28) {
        const elMid = (Math.max(rect.top, 0) + Math.min(rect.bottom, vh)) / 2;
        const dist = Math.abs(elMid - focalCenter);
        if (dist < bestCenterDist) {
          bestCenterDist = dist;
          activeEl = el;
          detectedZone = classifyElementContext(el);
        }
      }
    }

    setActiveContext(detectedZone);

    if (!activeEl || !detectedZone) {
      setCoords(defaultRest);
      return;
    }

    const activeRect = activeEl.getBoundingClientRect();

    // Candidate anchors positioned near the active segment without obscuring its content
    const candidates: FloatingCoords[] = mobile
      ? [
          // On mobile, choose between bottom-right and bottom-left based on zero/minimal overlap
          clampCoords(
            { left: vw - capsuleWidth - 16, top: vh - capsuleHeight - 16 },
            vw,
            vh,
            capsuleWidth,
            capsuleHeight,
            true
          ),
          clampCoords(
            { left: 16, top: vh - capsuleHeight - 16 },
            vw,
            vh,
            capsuleWidth,
            capsuleHeight,
            true
          ),
        ]
      : [
          // Desktop: glide gently near the vertical center of the active section on right/left outer margin
          clampCoords(
            {
              left: vw - capsuleWidth - 28,
              top: Math.round(
                Math.min(
                  Math.max((activeRect.top + activeRect.bottom) / 2 - capsuleHeight / 2, vh * 0.42),
                  vh - capsuleHeight - 28
                )
              ),
            },
            vw,
            vh,
            capsuleWidth,
            capsuleHeight,
            false
          ),
          clampCoords(
            {
              left: 28,
              top: Math.round(
                Math.min(
                  Math.max((activeRect.top + activeRect.bottom) / 2 - capsuleHeight / 2, vh * 0.42),
                  vh - capsuleHeight - 28
                )
              ),
            },
            vw,
            vh,
            capsuleWidth,
            capsuleHeight,
            false
          ),
          defaultRest,
        ];

    let chosen = candidates[0];
    let lowestScore = Number.POSITIVE_INFINITY;

    for (const candidate of candidates) {
      const score = measureCollisionScore(candidate, capsuleWidth, capsuleHeight, vw, vh);
      if (score < lowestScore) {
        lowestScore = score;
        chosen = candidate;
      }
    }

    setCoords(chosen);
  }, [capsuleWidth, capsuleHeight, reducedMotion]);

  useEffect(() => {
    computeContextualPlacement();
  }, [computeContextualPlacement]);

  useEffect(() => {
    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      if (paused) return;
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        computeContextualPlacement();
      }, 140);
    };

    const handleResize = () => {
      computeContextualPlacement();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, [paused, computeContextualPlacement]);

  const resolvedCoords =
    coords ||
    clampCoords(
      { left: viewport.vw - capsuleWidth - 24, top: viewport.vh - capsuleHeight - 24 },
      viewport.vw,
      viewport.vh,
      capsuleWidth,
      capsuleHeight,
      isMobile
    );

  return {
    coords: coords ? resolvedCoords : null,
    activeContext,
    isRightHalf: resolvedCoords.left + capsuleWidth / 2 >= viewport.vw / 2,
    isBottomHalf: resolvedCoords.top + capsuleHeight / 2 >= viewport.vh / 2,
    isMobile,
    reducedMotion,
  };
}
