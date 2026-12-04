/** % positions on the panel artwork — staggered twinkle timings (tree layout). */
export type GetInTouchTreeLight = {
  x: number;
  y: number;
  durationSec: number;
  delaySec: number;
};

export const GET_IN_TOUCH_TREE_IMAGE = {
  src: "/images/season/user44.svg",
  width: 374,
  height: 468,
  /** Tree-light overlays are tuned for cone-shaped trees; off for portrait season art. */
  showsTwinkleLights: false,
} as const;

export const GET_IN_TOUCH_TREE_LIGHTS: GetInTouchTreeLight[] = [
  { x: 50, y: 11, durationSec: 2.4, delaySec: 0 },
  { x: 44, y: 17, durationSec: 3.1, delaySec: 0.6 },
  { x: 56, y: 18, durationSec: 2.8, delaySec: 1.2 },
  { x: 38, y: 24, durationSec: 3.6, delaySec: 0.2 },
  { x: 48, y: 26, durationSec: 2.2, delaySec: 1.8 },
  { x: 62, y: 25, durationSec: 3.3, delaySec: 0.9 },
  { x: 35, y: 32, durationSec: 2.9, delaySec: 2.1 },
  { x: 52, y: 33, durationSec: 3.8, delaySec: 0.4 },
  { x: 65, y: 34, durationSec: 2.5, delaySec: 1.5 },
  { x: 42, y: 40, durationSec: 3.2, delaySec: 2.6 },
  { x: 58, y: 41, durationSec: 2.7, delaySec: 0.7 },
  { x: 33, y: 47, durationSec: 3.5, delaySec: 1.1 },
  { x: 50, y: 48, durationSec: 2.3, delaySec: 2.9 },
  { x: 67, y: 49, durationSec: 3.0, delaySec: 0.3 },
  { x: 40, y: 55, durationSec: 2.6, delaySec: 1.7 },
  { x: 55, y: 56, durationSec: 3.4, delaySec: 2.3 },
  { x: 30, y: 62, durationSec: 2.8, delaySec: 0.8 },
  { x: 48, y: 63, durationSec: 3.7, delaySec: 1.9 },
  { x: 64, y: 64, durationSec: 2.4, delaySec: 2.5 },
  { x: 38, y: 70, durationSec: 3.1, delaySec: 0.5 },
  { x: 52, y: 71, durationSec: 2.9, delaySec: 1.3 },
  { x: 44, y: 78, durationSec: 3.3, delaySec: 2.0 },
  { x: 58, y: 79, durationSec: 2.5, delaySec: 0.1 },
  { x: 50, y: 86, durationSec: 3.2, delaySec: 1.6 },
];