"use client";

import { motion, type Transition } from "framer-motion";
import type { ReactNode } from "react";

/** Default easing — matches common Haul247 scroll-reveal curves */
export const SCROLL_REVEAL_DEFAULT_EASE = [0.16, 1, 0.3, 1] as const;

export const SCROLL_REVEAL_DEFAULT_DURATION = 0.65;
export const SCROLL_REVEAL_DEFAULT_VIEWPORT_AMOUNT = 0.2;
export const SCROLL_REVEAL_DEFAULT_INITIAL_Y = 20;

const motionTags = {
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  div: motion.div
} as const;

export type ScrollRevealTag = keyof typeof motionTags;

export type ScrollRevealParagraphProps = {
  /** Root element — use `h2` for headings (do not nest `<h2>` inside the default `<p>`). */
  as?: ScrollRevealTag;
  children: ReactNode;
  className?: string;
  /** Entrance transition length in seconds */
  transitionDuration?: number;
  transitionDelay?: number;
  /** Passed to `viewport.amount` — fraction of the element that must be visible */
  viewportAmount?: number;
  /** If true, animation runs only the first time the element enters the viewport */
  viewportOnce?: boolean;
  /** e.g. `"0px 0px -10% 0px"` — expands/shrinks the intersection root */
  viewportMargin?: string;
  ease?: Transition["ease"];
  /** Initial vertical offset in px (`y` in `initial`) */
  initialOffsetY?: number;
  /** Target vertical offset in px when in view (`y` in `whileInView`) */
  inViewOffsetY?: number;
};

export function ScrollRevealParagraph({
  as = "p",
  children,
  className,
  transitionDuration = SCROLL_REVEAL_DEFAULT_DURATION,
  transitionDelay = 0,
  viewportAmount = SCROLL_REVEAL_DEFAULT_VIEWPORT_AMOUNT,
  viewportOnce = false,
  viewportMargin,
  ease = SCROLL_REVEAL_DEFAULT_EASE,
  initialOffsetY = SCROLL_REVEAL_DEFAULT_INITIAL_Y,
  inViewOffsetY = 0
}: ScrollRevealParagraphProps) {
  const MotionTag = motionTags[as];
  return (
    <MotionTag
      initial={{ opacity: 0, y: initialOffsetY }}
      whileInView={{ opacity: 1, y: inViewOffsetY }}
      viewport={{
        amount: viewportAmount,
        once: viewportOnce,
        ...(viewportMargin !== undefined ? { margin: viewportMargin } : {})
      }}
      transition={{ duration: transitionDuration, delay: transitionDelay, ease }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
