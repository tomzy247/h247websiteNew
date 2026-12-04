/** Individual hero baubles — shared hanger, ball-only PNGs */
export type HeroOrnamentSwingPiece = {
  id: string;
  src: string;
  width: number;
  height: number;
  /** Horizontal slot on cluster (0–1) */
  x: number;
  y: number;
  w: number;
  h: number;
  duration: number;
  delay: number;
  zIndex: number;
  /** Hanger as share of column height (1st longest, 4th > 2nd > 3rd). */
  hangerLengthRatio: number;
  pendulumLength: number;
  initAngleRad: number;
};

export const HERO_ORNAMENT_CLUSTER = {
  width: 320,
  height: 368,
} as const;

/** Left→right: ball-1 … ball-4. Hanger length: 1 > 4 > 2 > 3. */
export const HERO_ORNAMENT_SWING_PIECES: HeroOrnamentSwingPiece[] = [
  {
    id: "ball-1",
    src: "/images/season/hero-balls/ball-1.png",
    width: 512,
    height: 512,
    x: 0,
    y: 0,
    w: 0.27,
    h: 1,
    duration: 4.4,
    delay: 0,
    zIndex: 2,
    hangerLengthRatio: 0.36,
    pendulumLength: 0.26,
    initAngleRad: 0.085,
  },
  {
    id: "ball-2",
    src: "/images/season/hero-balls/ball-2.png",
    width: 512,
    height: 512,
    x: 0.19,
    y: 0,
    w: 0.27,
    h: 1,
    duration: 4.1,
    delay: 0.1,
    zIndex: 3,
    hangerLengthRatio: 0.25,
    pendulumLength: 0.21,
    initAngleRad: 0.09,
  },
  {
    id: "ball-3",
    src: "/images/season/hero-balls/ball-3.png",
    width: 512,
    height: 512,
    x: 0.38,
    y: 0,
    w: 0.27,
    h: 1,
    duration: 4.6,
    delay: 0.18,
    zIndex: 4,
    hangerLengthRatio: 0.2,
    pendulumLength: 0.19,
    initAngleRad: 0.08,
  },
  {
    id: "ball-4",
    src: "/images/season/hero-balls/ball-4.png",
    width: 512,
    height: 512,
    x: 0.57,
    y: 0,
    w: 0.27,
    h: 1,
    duration: 4.2,
    delay: 0.26,
    zIndex: 3,
    hangerLengthRatio: 0.3,
    pendulumLength: 0.23,
    initAngleRad: 0.092,
  },
];