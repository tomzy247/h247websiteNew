/** Decorative 6-point snowflake for the seasonal entry loader. */
export function SeasonLoaderSnowflake() {
  return (
    <svg
      className="season-entry-loader__flake"
      viewBox="0 0 32 32"
      aria-hidden
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      >
        <path d="M16 4v24M16 4l-2.5 3.5M16 4l2.5 3.5M16 28l-2.5-3.5M16 28l2.5-3.5M4 16h24M4 16l3.5-2.5M4 16l3.5 2.5M28 16l-3.5-2.5M28 16l-3.5 2.5M7.5 7.5l17 17M24.5 7.5l-17 17" />
        <circle cx="16" cy="16" r="2.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}