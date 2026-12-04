/** True for the marketing home page (full heavy season UI lives there). */
export function isMarketingHomePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/";
}

/** Inner marketing pages get the light seasonal layer when season mode is on. */
export function shouldShowSubtleSeasonPageDecor(
  pathname: string,
  seasonEnabled: boolean,
): boolean {
  return seasonEnabled && !isMarketingHomePath(pathname);
}

export type SeasonSubtleSnowflake = {
  leftPct: number;
  delaySec: number;
  durationSec: number;
  sizePx: number;
};

/** Inner-page snowfall — tuned for visibility without overpowering content. */
export const SEASON_SUBTLE_SNOWFLAKES: SeasonSubtleSnowflake[] = [
  { leftPct: 4, delaySec: 0, durationSec: 18, sizePx: 12 },
  { leftPct: 7, delaySec: 2.5, durationSec: 19, sizePx: 14 },
  { leftPct: 12, delaySec: 5.5, durationSec: 20, sizePx: 11 },
  { leftPct: 18, delaySec: 9, durationSec: 21, sizePx: 13 },
  { leftPct: 20, delaySec: 4, durationSec: 22, sizePx: 12 },
  { leftPct: 27, delaySec: 11, durationSec: 19, sizePx: 12 },
  { leftPct: 34, delaySec: 1.5, durationSec: 20, sizePx: 13 },
  { leftPct: 41, delaySec: 7, durationSec: 23, sizePx: 11 },
  { leftPct: 48, delaySec: 8, durationSec: 21, sizePx: 11 },
  { leftPct: 52, delaySec: 13, durationSec: 18, sizePx: 12 },
  { leftPct: 58, delaySec: 3, durationSec: 22, sizePx: 13 },
  { leftPct: 61, delaySec: 2, durationSec: 24, sizePx: 14 },
  { leftPct: 67, delaySec: 6, durationSec: 20, sizePx: 12 },
  { leftPct: 74, delaySec: 11, durationSec: 19, sizePx: 12 },
  { leftPct: 81, delaySec: 10, durationSec: 21, sizePx: 14 },
  { leftPct: 88, delaySec: 6, durationSec: 22, sizePx: 13 },
  { leftPct: 92, delaySec: 14, durationSec: 20, sizePx: 11 },
  { leftPct: 96, delaySec: 3, durationSec: 23, sizePx: 11 },
];

export function flakeParallaxOffset(
  flake: SeasonSubtleSnowflake,
  mouseX: number,
  mouseY: number,
  viewportWidth: number,
  viewportHeight: number,
): { x: number; y: number } {
  if (viewportWidth <= 0 || viewportHeight <= 0) return { x: 0, y: 0 };
  const nx = mouseX / viewportWidth - 0.5;
  const ny = mouseY / viewportHeight - 0.5;
  const bias = (flake.leftPct / 100 - 0.5) * 0.35;
  return {
    x: (nx + bias) * 14,
    y: ny * 10,
  };
}