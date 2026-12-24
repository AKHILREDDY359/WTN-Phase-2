export function Logo({ size = 24, showWordmark = true }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.4" />
        <ellipse
          cx="16"
          cy="16"
          rx="13.5"
          ry="6"
          transform="rotate(-35 16 16)"
          stroke="#A2A3E9"
          strokeWidth="1.4"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="13.5"
          ry="6"
          transform="rotate(35 16 16)"
          stroke="#696AAC"
          strokeWidth="1.4"
        />
        <path d="M16 11.5v9M11.5 16h9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
      {showWordmark && (
        <span className="font-mono text-xs font-semibold tracking-[0.22em] text-fg">
          MEDCORE
        </span>
      )}
    </div>
  );
}
