"use client";

import type { CSSProperties } from "react";
import { useSeasonDesign } from "@/components/season/season-design-provider";

const HOVER_STARS: {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delaySec: number;
  durationSec: number;
  sizePx: number;
}[] = [
  { top: "2%", left: "6%", delaySec: 0, durationSec: 2.8, sizePx: 11 },
  { top: "4%", right: "8%", delaySec: 0.35, durationSec: 3.1, sizePx: 9 },
  { top: "38%", left: "-2%", delaySec: 0.6, durationSec: 2.6, sizePx: 10 },
  { top: "42%", right: "-1%", delaySec: 0.2, durationSec: 3.4, sizePx: 11 },
  { bottom: "28%", left: "4%", delaySec: 0.85, durationSec: 3, sizePx: 9 },
  { bottom: "24%", right: "5%", delaySec: 0.45, durationSec: 2.9, sizePx: 10 },
  { bottom: "2%", left: "18%", delaySec: 0.15, durationSec: 3.2, sizePx: 8 },
  { bottom: "1%", right: "16%", delaySec: 0.7, durationSec: 2.7, sizePx: 9 },
];

/** Small gold stars that appear around a card on hover (season only). */
export function SeasonCardHoverStars() {
  const seasonOn = useSeasonDesign();
  if (!seasonOn) return null;

  return (
    <div className="season-card-hover-stars" aria-hidden>
      {HOVER_STARS.map((star, index) => (
        <span
          key={index}
          className="season-card-hover-stars__star"
          style={
            {
              top: star.top,
              left: star.left,
              right: star.right,
              bottom: star.bottom,
              fontSize: `${star.sizePx}px`,
              animationDelay: `${star.delaySec}s`,
              animationDuration: `${star.durationSec}s`,
            } satisfies CSSProperties
          }
        >
          ✦
        </span>
      ))}
    </div>
  );
}