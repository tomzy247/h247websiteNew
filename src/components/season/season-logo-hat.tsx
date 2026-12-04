export function SeasonLogoHat() {
  return (
    <svg
      className="logo-hat festive-only block"
      viewBox="0 0 44 34"
      aria-hidden
    >
      <defs>
        <linearGradient id="hat-red" x1="20%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#e05a6b" />
          <stop offset="55%" stopColor="#c7394b" />
          <stop offset="100%" stopColor="#8b2434" />
        </linearGradient>
        <linearGradient id="hat-red-shadow" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#6e1f28" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#6e1f28" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hat-brim" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#f5efe6" />
          <stop offset="100%" stopColor="#ddd0c0" />
        </linearGradient>
        <radialGradient id="hat-pom" cx="35%" cy="30%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f5efe6" />
          <stop offset="100%" stopColor="#e8ddd0" />
        </radialGradient>
      </defs>
      <path
        d="M7 25 C9 15 17 6 29 5 C35 4.6 39 8 38 13 C37 16 35 15 34 13 C33 11 31 10.5 29 12 C27 15 29 21 31 25 Z"
        fill="url(#hat-red)"
      />
      <path
        d="M7 25 C9 15 17 6 29 5 C24 9 20 16 19 25 Z"
        fill="url(#hat-red-shadow)"
      />
      <path
        d="M4 23 H34 C32 19 28 17 24 17 C18 17 12 19 4 23 Z"
        fill="url(#hat-brim)"
      />
      <rect x="4" y="23" width="30" height="7" rx="3.5" fill="url(#hat-brim)" />
      {[
        [8, 24],
        [14, 25],
        [20, 25.5],
        [26, 25],
        [32, 24],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" fill="#fff" opacity="0.65" />
      ))}
      <circle cx="38" cy="13.5" r="4.4" fill="url(#hat-pom)" />
      <circle cx="36.5" cy="12.2" r="1.8" fill="#fff" opacity="0.55" />
      <circle cx="39.5" cy="14.5" r="1.2" fill="#fff" opacity="0.35" />
    </svg>
  );
}