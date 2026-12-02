"use client";

import {
  createElement,
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type ReactNode
} from "react";

/** Namespaced classes — bidirectional scroll fade (sabi.am–style) */
const BASE = "haul-fade-up";
const VISIBLE = "haul-fade-up--visible";

export const HAUL_FADE_UP_DEFAULT_THRESHOLD = 0.2;
export const HAUL_FADE_UP_DEFAULT_ROOT_MARGIN = "0px 0px -20px 0px";

export type HaulFadeUpAs =
  | "div"
  | "span"
  | "p"
  | "blockquote"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "section"
  | "article"
  | "header"
  | "footer"
  | "aside"
  | "nav"
  | "main"
  | "li"
  | "ul"
  | "ol";

export type HaulFadeUpProps = {
  /** DOM tag for the animated wrapper */
  as?: HaulFadeUpAs;
  children?: ReactNode;
  className?: string;
  /** Stagger preset — maps to transition-delay 0.05s steps */
  delayStep?: 1 | 2 | 3 | 4 | 5;
  /** IntersectionObserver threshold (0–1) */
  threshold?: number;
  rootMargin?: string;
  /** Custom delay in ms; overrides `delayStep` when set */
  transitionDelayMs?: number;
  id?: string;
  role?: string;
  ariaLabel?: string;
};

/**
 * Scroll-triggered fade + translateY (25px → 0), toggles on enter/leave viewport.
 * Matches IntersectionObserver: threshold 0.2, rootMargin bottom -20px, optional stagger delays.
 */
export function HaulFadeUp({
  as = "div",
  children,
  className = "",
  delayStep,
  threshold = HAUL_FADE_UP_DEFAULT_THRESHOLD,
  rootMargin = HAUL_FADE_UP_DEFAULT_ROOT_MARGIN,
  transitionDelayMs,
  id: elementId,
  role,
  ariaLabel
}: HaulFadeUpProps) {
  const observedId = useId().replace(/:/g, "");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = document.querySelector<HTMLElement>(
      `[data-haul-fade-up-id="${observedId}"]`
    );
    if (!el || typeof IntersectionObserver === "undefined") return;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setVisible(entry.isIntersecting);
          }
        },
        { threshold, rootMargin }
      );

      observer.observe(el);

      const t = window.setTimeout(() => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setVisible(true);
        }
      }, 100);

      return () => {
        window.clearTimeout(t);
        observer.disconnect();
      };
  }, [observedId, threshold, rootMargin]);

    const delayClass =
      transitionDelayMs === undefined && delayStep
        ? `haul-fade-up--delay-${delayStep}`
        : "";

    const style: CSSProperties | undefined =
      transitionDelayMs !== undefined
        ? { transitionDelay: `${transitionDelayMs}ms` }
        : undefined;

    const classes = [BASE, delayClass, visible ? VISIBLE : "", className]
      .filter(Boolean)
      .join(" ");

  return createElement(
    as,
    {
      id: elementId,
      role,
      "aria-label": ariaLabel,
      "data-haul-fade-up-id": observedId,
      className: classes,
      style
    },
    children
  );
}
