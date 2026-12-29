/**
 * Single place where GSAP and its plugins are registered.
 * Import { gsap, ScrollTrigger, ... } from here, never from 'gsap' directly,
 * so registration happens exactly once and tree-shaking stays predictable.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { useGSAP } from '@gsap/react';

const isBrowser = typeof window !== 'undefined';

if (isBrowser) {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, ScrambleTextPlugin, useGSAP);
  CustomEase.create('cut', '0.76,0,0.24,1');
  CustomEase.create('expo', '0.16,1,0.3,1');
  CustomEase.create('soft', '0.33,1,0.68,1');
  gsap.defaults({ ease: 'expo', duration: 1.1 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Dev-only handle for debugging in the browser console (stripped from production builds).
  if (import.meta.env.DEV) Object.assign(window, { gsap, ScrollTrigger });
}

/** Motion tokens shared by every animation (mirrors docs/02-creative-direction.md). */
export const motion = {
  dur: { micro: 0.25, ui: 0.6, reveal: 1.1, cut: 1.0 },
  stagger: { chars: 0.028, words: 0.06, lines: 0.1 },
} as const;

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, useGSAP };
