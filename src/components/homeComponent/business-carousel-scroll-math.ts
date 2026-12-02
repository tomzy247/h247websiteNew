export function clampIndex(index: number, slideCount: number): number {
  if (slideCount <= 0) return 0;
  return Math.min(slideCount - 1, Math.max(0, index));
}

/** Map ScrollTrigger progress (0..1) to active slide index. */
export function activeIndexFromScrollProgress(progress: number, slideCount: number): number {
  if (slideCount <= 1) return 0;
  const clamped = Math.min(1, Math.max(0, progress));
  return clampIndex(Math.round(clamped * (slideCount - 1)), slideCount);
}

/**
 * Page scroll Y that aligns the scrubbed carousel with a given slide.
 * Uses ScrollTrigger pixel range [triggerStart, triggerEnd].
 */
export function scrollYForSlideIndex(
  index: number,
  slideCount: number,
  triggerStart: number,
  triggerEnd: number
): number {
  const i = clampIndex(index, slideCount);
  if (slideCount <= 1) return triggerStart;
  const t = i / (slideCount - 1);
  return triggerStart + (triggerEnd - triggerStart) * t;
}
