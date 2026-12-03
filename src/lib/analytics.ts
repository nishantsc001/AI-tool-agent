import { track } from '@vercel/analytics';

export type AnalyticsPropValue = string | number | boolean | null | undefined;
export type AnalyticsProps = Record<string, AnalyticsPropValue>;

/**
 * Safely emits a privacy-clean custom conversion event to Vercel Web Analytics.
 */
export function trackEvent(
  name: string,
  properties?: AnalyticsProps,
): void {
  try {
    track(name, properties);
  } catch {
    // Never block user interactions if analytics fails or is blocked
  }
}
