"use client";

import type { CSSProperties } from "react";
import { useSeasonDesign } from "@/components/season/season-design-provider";
import { GET_IN_TOUCH_GREETING_SNOWFLAKES } from "@/lib/get-in-touch-greeting-snowflakes";
import { GET_IN_TOUCH_SEASON_GREETING } from "@/lib/get-in-touch-season-greeting";

export function GetInTouchSeasonGreeting() {
  const seasonOn = useSeasonDesign();

  if (!seasonOn) return null;

  const g = GET_IN_TOUCH_SEASON_GREETING;

  return (
    <div
      className="get-in-touch-season-greeting pointer-events-none"
      aria-label={`${g.eyebrow}. ${g.title}`}
      role="complementary"
    >
      <div className="get-in-touch-season-greeting__card">
        <div className="get-in-touch-season-greeting__flakes" aria-hidden>
          {GET_IN_TOUCH_GREETING_SNOWFLAKES.map((flake, index) => (
            <span
              key={index}
              className="get-in-touch-season-greeting__flake"
              style={
                {
                  left: flake.left,
                  width: flake.sizePx,
                  height: flake.sizePx,
                  animationDuration: `${flake.durationSec}s`,
                  animationDelay: `${flake.delaySec}s`,
                } satisfies CSSProperties
              }
            />
          ))}
        </div>
        <div className="get-in-touch-season-greeting__content">
          <p className="get-in-touch-season-greeting__eyebrow">
            <span className="star xmas-twinkle" aria-hidden>
              &#10022;
            </span>
            {g.eyebrow}
          </p>
          <p className="get-in-touch-season-greeting__title">{g.title}</p>
          <p className="get-in-touch-season-greeting__line">{g.line}</p>
          <p className="get-in-touch-season-greeting__signoff">{g.signoff}</p>
        </div>
      </div>
    </div>
  );
}