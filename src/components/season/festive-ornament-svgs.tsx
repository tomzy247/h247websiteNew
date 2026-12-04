"use client";

import { useId } from "react";

type SvgProps = { className?: string };

export function GiftBoxSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg
      viewBox="0 0 100 108"
      width="100"
      height="108"
      aria-hidden
      className={className ?? "block"}
    >
      <defs>
        <linearGradient id={p("paper")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e85a6d" />
          <stop offset="45%" stopColor="#c7394b" />
          <stop offset="100%" stopColor="#8b2434" />
        </linearGradient>
        <linearGradient id={p("side")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#962d3a" />
          <stop offset="100%" stopColor="#6e1f28" />
        </linearGradient>
        <linearGradient id={p("lid")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d44a5d" />
          <stop offset="100%" stopColor="#a92e3f" />
        </linearGradient>
        <linearGradient id={p("ribbon")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff6dc" />
          <stop offset="35%" stopColor="#e6b450" />
          <stop offset="70%" stopColor="#c8942a" />
          <stop offset="100%" stopColor="#e8c36a" />
        </linearGradient>
        <filter id={p("paperTex")} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.95  0 0 0 0 0.95  0 0 0 0 0.95  0 0 0 0.06 0" in="noise" result="grain" />
          <feBlend in="SourceGraphic" in2="grain" mode="multiply" />
        </filter>
        <filter id={p("shadow")} x="-30%" y="-20%" width="160%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000" floodOpacity="0.45" />
          <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#fff" floodOpacity="0.08" />
        </filter>
      </defs>
      <g filter={`url(#${p("shadow")})`}>
        {/* Right face */}
        <path d="M68 38 L88 48 L88 88 L68 80 Z" fill={`url(#${p("side")})`} />
        {/* Front face */}
        <path
          d="M12 38 L68 38 L68 88 L12 80 Z"
          fill={`url(#${p("paper")})`}
          filter={`url(#${p("paperTex")})`}
        />
        {/* Lid */}
        <path d="M8 32 L72 32 L68 38 L12 38 Z" fill={`url(#${p("lid")})`} />
        <path d="M72 32 L88 42 L88 48 L68 38 Z" fill="#7a1f2c" opacity="0.85" />
        {/* Vertical ribbon */}
        <rect x="44" y="32" width="10" height="58" fill={`url(#${p("ribbon")})`} />
        <rect x="46" y="32" width="2" height="58" fill="#000" opacity="0.12" />
        {/* Horizontal ribbon */}
        <rect x="12" y="52" width="56" height="9" fill={`url(#${p("ribbon")})`} />
        <rect x="12" y="54" width="56" height="2" fill="#000" opacity="0.1" />
        {/* Bow */}
        <ellipse cx="32" cy="28" rx="14" ry="10" fill={`url(#${p("ribbon")})`} />
        <ellipse cx="52" cy="28" rx="14" ry="10" fill={`url(#${p("ribbon")})`} />
        <circle cx="42" cy="30" r="5.5" fill="#c8942a" />
        <circle cx="42" cy="30" r="5.5" fill="#fff" opacity="0.12" />
        {/* Paper sheen */}
        <path
          d="M16 42 L38 42 L34 72 L14 70 Z"
          fill="#fff"
          opacity="0.08"
        />
      </g>
    </svg>
  );
}

export function TreeTopperSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 48 56" width="40" height="46" aria-hidden className={className ?? "block"}>
      <defs>
        <linearGradient id={p("gold")} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#fff8e8" />
          <stop offset="40%" stopColor="#e6b450" />
          <stop offset="100%" stopColor="#b8862a" />
        </linearGradient>
        <filter id={p("glow")} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#e6b450" floodOpacity="0.65" />
          <feGaussianBlur stdDeviation="1.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M24 2 L43 26 L31 26 L34 48 L24 42 L14 48 L17 26 L5 26 Z"
        fill={`url(#${p("gold")})`}
        filter={`url(#${p("glow")})`}
      />
      <path d="M24 2 L28 18 L20 26 L24 2" fill="#fff" opacity="0.4" />
      <path d="M24 42 L26 48 L22 48 Z" fill="#b8862a" opacity="0.35" />
    </svg>
  );
}

export function WreathSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 96 96" width="80" height="80" aria-hidden className={className ?? "block"}>
      <defs>
        <radialGradient id={p("needles")} cx="40%" cy="35%">
          <stop offset="0%" stopColor="#3d9468" />
          <stop offset="100%" stopColor="#1f4d38" />
        </radialGradient>
        <filter id={p("soft")}>
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.25" />
        </filter>
      </defs>
      <g filter={`url(#${p("soft")})`}>
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          const cx = 48 + Math.cos(a) * 30;
          const cy = 48 + Math.sin(a) * 30;
          const rot = (a * 180) / Math.PI + 90;
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="9"
              ry="5"
              fill={`url(#${p("needles")})`}
              transform={`rotate(${rot} ${cx} ${cy})`}
              opacity="0.92"
            />
          );
        })}
        <circle cx="36" cy="40" r="5" fill="#b42a3c" />
        <circle cx="34.5" cy="38.5" r="1.5" fill="#fff" opacity="0.35" />
        <circle cx="56" cy="44" r="4.5" fill="#e6b450" />
        <circle cx="54.5" cy="42.5" r="1.3" fill="#fff" opacity="0.4" />
        <circle cx="48" cy="58" r="4" fill="#b42a3c" />
        <circle cx="48" cy="48" r="14" fill="none" stroke="#1a3d2c" strokeWidth="3" opacity="0.2" />
        <path
          d="M48 34 Q44 30 40 34 Q48 38 56 34 Q52 30 48 34"
          fill="#c7394b"
          opacity="0.95"
        />
        <ellipse cx="46" cy="32" rx="2" ry="1.2" fill="#fff" opacity="0.25" />
      </g>
    </svg>
  );
}

export function BaubleSvg({ color = "#c7394b", className }: { color?: string; className?: string }) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 48 62" width="44" height="56" aria-hidden className={className ?? "block"}>
      <defs>
        <radialGradient id={p("glass")} cx="32%" cy="28%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="18%" stopColor={color} />
          <stop offset="85%" stopColor={color} />
          <stop offset="100%" stopColor="#3a1520" />
        </radialGradient>
        <linearGradient id={p("cap")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c8942a" />
          <stop offset="50%" stopColor="#f0d080" />
          <stop offset="100%" stopColor="#a67c20" />
        </linearGradient>
        <filter id={p("sh")}>
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.35" />
        </filter>
      </defs>
      <g filter={`url(#${p("sh")})`}>
        <rect x="18" y="2" width="12" height="10" rx="2" fill={`url(#${p("cap")})`} />
        <rect x="22" y="0" width="4" height="6" rx="1" fill="#888" />
        <ellipse cx="24" cy="36" rx="17" ry="22" fill={`url(#${p("glass")})`} />
        <ellipse cx="16" cy="28" rx="5" ry="8" fill="#fff" opacity="0.35" />
        <ellipse cx="28" cy="44" rx="8" ry="3" fill="#fff" opacity="0.08" />
      </g>
    </svg>
  );
}

export function BellsSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 80 64" width="72" height="58" aria-hidden className={className ?? "block"}>
      <defs>
        <linearGradient id={p("brass")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff0c8" />
          <stop offset="40%" stopColor="#e6b450" />
          <stop offset="100%" stopColor="#a67c20" />
        </linearGradient>
        <filter id={p("sh")}>
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodOpacity="0.4" />
        </filter>
      </defs>
      <g filter={`url(#${p("sh")})`}>
        <path d="M16 6 L16 34 Q16 46 10 48 L18 52 Q26 46 26 34 L26 6 Z" fill={`url(#${p("brass")})`} />
        <ellipse cx="16" cy="6" rx="6" ry="2" fill="#d4a840" />
        <circle cx="16" cy="50" r="3.2" fill="#c8942a" />
        <path d="M48 2 L48 32 Q48 44 42 46 L50 50 Q58 44 58 32 L58 2 Z" fill={`url(#${p("brass")})`} />
        <ellipse cx="48" cy="2" rx="6" ry="2" fill="#d4a840" />
        <circle cx="48" cy="48" r="3.2" fill="#c8942a" />
        <path d="M16 8 Q32 2 48 6" fill="none" stroke="#fff8e0" strokeWidth="2" opacity="0.7" />
        <ellipse cx="20" cy="22" rx="3" ry="6" fill="#fff" opacity="0.22" />
        <ellipse cx="52" cy="18" rx="3" ry="6" fill="#fff" opacity="0.22" />
      </g>
    </svg>
  );
}

export function CandyCaneSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 40 96" width="36" height="86" aria-hidden className={className ?? "block"}>
      <defs>
        <linearGradient id={p("cane")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e85a6d" />
          <stop offset="100%" stopColor="#b42a3c" />
        </linearGradient>
        <filter id={p("sh")}>
          <feDropShadow dx="2" dy="4" stdDeviation="2" floodOpacity="0.3" />
        </filter>
      </defs>
      <g filter={`url(#${p("sh")})`}>
        <path
          d="M20 44 L20 88 M20 44 C20 28 34 22 34 10 C26 6 16 12 16 26 L16 88"
          fill="none"
          stroke={`url(#${p("cane")})`}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M20 44 L20 88 M20 44 C20 28 34 22 34 10 C26 6 16 12 16 26 L16 88"
          fill="none"
          stroke="#fff"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray="7 7"
          opacity="0.85"
        />
        <path d="M14 50 L18 88" stroke="#fff" strokeWidth="3" opacity="0.15" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function GingerbreadSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 60 78" width="52" height="68" aria-hidden className={className ?? "block"}>
      <defs>
        <radialGradient id={p("cookie")} cx="45%" cy="35%">
          <stop offset="0%" stopColor="#e8a876" />
          <stop offset="100%" stopColor="#9a5c38" />
        </radialGradient>
        <filter id={p("sh")}>
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.35" />
        </filter>
      </defs>
      <g filter={`url(#${p("sh")})`}>
        <ellipse cx="30" cy="42" rx="24" ry="28" fill={`url(#${p("cookie")})`} />
        <circle cx="30" cy="14" r="10" fill={`url(#${p("cookie")})`} />
        <circle cx="10" cy="40" r="7" fill={`url(#${p("cookie")})`} />
        <circle cx="50" cy="40" r="7" fill={`url(#${p("cookie")})`} />
        <circle cx="22" cy="34" r="2.8" fill="#3d2817" />
        <circle cx="38" cy="34" r="2.8" fill="#3d2817" />
        <path d="M24 44 Q30 50 36 44" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.9" />
        <rect x="24" y="8" width="5" height="7" rx="1.5" fill="#fff" opacity="0.85" />
        <rect x="32" y="8" width="5" height="7" rx="1.5" fill="#fff" opacity="0.85" />
        <circle cx="30" cy="48" r="2" fill="#5c3820" />
        <circle cx="22" cy="52" r="1.5" fill="#5c3820" />
        <circle cx="38" cy="52" r="1.5" fill="#5c3820" />
      </g>
    </svg>
  );
}

export function BowSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;

  return (
    <svg viewBox="0 0 76 52" width="68" height="48" aria-hidden className={className ?? "block"}>
      <defs>
        <linearGradient id={p("red")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e85a6d" />
          <stop offset="50%" stopColor="#c7394b" />
          <stop offset="100%" stopColor="#8b2434" />
        </linearGradient>
        <linearGradient id={p("tail")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e6b450" />
          <stop offset="100%" stopColor="#a67c20" />
        </linearGradient>
        <filter id={p("sh")}>
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodOpacity="0.35" />
        </filter>
      </defs>
      <g filter={`url(#${p("sh")})`}>
        <path d="M38 26 L10 8 Q6 14 8 22 L12 38 Q20 32 38 26 Z" fill={`url(#${p("red")})`} />
        <path d="M38 26 L66 8 Q70 14 68 22 L64 38 Q56 32 38 26 Z" fill={`url(#${p("red")})`} />
        <ellipse cx="22" cy="20" rx="6" ry="4" fill="#fff" opacity="0.12" />
        <ellipse cx="54" cy="20" rx="6" ry="4" fill="#fff" opacity="0.12" />
        <circle cx="38" cy="26" r="7" fill="#962d3a" />
        <circle cx="38" cy="26" r="7" fill="#fff" opacity="0.1" />
        <path d="M38 32 L38 50" stroke={`url(#${p("tail")})`} strokeWidth="5" strokeLinecap="round" />
        <path d="M38 40 L30 48 M38 40 L46 48" stroke={`url(#${p("tail")})`} strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FairyLightsSvg({ className }: SvgProps) {
  const id = useId();
  const p = (n: string) => `${id}-${n}`;
  const bulbs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  return (
    <svg
      viewBox="0 0 360 36"
      width="360"
      height="36"
      aria-hidden
      className={className ?? "block h-9 w-full max-w-[360px]"}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {(["gold", "cran", "pine", "warm"] as const).map((key, i) => (
          <radialGradient key={key} id={p(`bulb-${i}`)} cx="40%" cy="35%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="45%" stopColor={["#e6b450", "#c7394b", "#2e7a5a", "#fff2d2"][i]} />
            <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0.5" />
          </radialGradient>
        ))}
      </defs>
      <path
        d="M4 8 Q60 22 120 10 T240 12 T360 10"
        fill="none"
        stroke="#2a2a2a"
        strokeWidth="2.2"
        opacity="0.85"
      />
      <path
        d="M4 8 Q60 22 120 10 T240 12 T360 10"
        fill="none"
        stroke="#4a4a4a"
        strokeWidth="0.8"
        opacity="0.5"
      />
      {bulbs.map((i) => {
        const x = 18 + i * 28;
        const y = 14 + (i % 2 === 0 ? 2 : 10);
        return (
          <g key={i}>
            <line x1={x} y1={y - 8} x2={x} y2={y - 2} stroke="#555" strokeWidth="1.2" />
            <rect x={x - 3} y={y - 2} width="6" height="4" rx="1" fill="#3a3a3a" />
            <ellipse
              cx={x}
              cy={y + 8}
              rx="5.5"
              ry="7"
              fill={`url(#${p(`bulb-${i % 4}`)})`}
              className={`fairy-bulb fairy-bulb--${i % 4}`}
            />
            <ellipse cx={x - 2} cy={y + 6} rx="1.5" ry="2.5" fill="#fff" opacity="0.45" />
          </g>
        );
      })}
    </svg>
  );
}