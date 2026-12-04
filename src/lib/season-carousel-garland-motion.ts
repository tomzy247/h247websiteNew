/** Garland moves with the carousel track but at a lower rate for a subtle parallax cue. */
export const SEASON_CAROUSEL_GARLAND_PARALLAX = 0.2;

export function garlandShiftPx(trackShiftPx: number): number {
  return trackShiftPx * SEASON_CAROUSEL_GARLAND_PARALLAX;
}