"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useSeasonDesign } from "@/components/season/season-design-provider";
import type { ReactNode } from "react";
import {
  GET_IN_TOUCH_TREE_IMAGE,
  GET_IN_TOUCH_TREE_LIGHTS,
} from "@/lib/get-in-touch-tree-lights";

type GetInTouchTreeProps = {
  children?: ReactNode;
};

/** Season art column with optional soft light twinkle overlays. */
export function GetInTouchTree({ children }: GetInTouchTreeProps) {
  const seasonOn = useSeasonDesign();
  const reduceMotion = useReducedMotion() === true;
  const showSparks =
    seasonOn && !reduceMotion && GET_IN_TOUCH_TREE_IMAGE.showsTwinkleLights;

  return (
    <div className="get-in-touch-tree absolute inset-0 flex items-end justify-center md:items-center">
      <div
        className={
          seasonOn
            ? "get-in-touch-tree__frame get-in-touch-tree__frame--season relative h-full max-h-full w-full max-w-full md:h-full md:w-auto"
            : "get-in-touch-tree__frame relative h-full max-h-full w-full max-w-full md:h-full md:w-auto"
        }
      >
        <Image
          src={GET_IN_TOUCH_TREE_IMAGE.src}
          alt="Festive seasonal greeting artwork"
          fill
          quality={90}
          className="object-contain object-bottom md:object-center"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        {showSparks ? (
          <div className="get-in-touch-tree__lights" aria-hidden>
            {GET_IN_TOUCH_TREE_LIGHTS.map((light, index) => (
              <span
                key={index}
                className="get-in-touch-tree__spark"
                style={
                  {
                    left: `${light.x}%`,
                    top: `${light.y}%`,
                    animationDuration: `${light.durationSec}s`,
                    animationDelay: `${light.delaySec}s`,
                  } satisfies CSSProperties
                }
              />
            ))}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}