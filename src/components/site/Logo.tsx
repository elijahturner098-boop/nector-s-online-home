export function Logo({ size = 28, badge = "url(#navH)" }: { size?: number; badge?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <rect x="14" y="14" width="20" height="92" fill="var(--cream)" />
      <rect x="86" y="14" width="20" height="92" fill="var(--cream)" />
      <polygon points="14,14 34,14 106,106 86,106" fill={badge} />
      <polygon points="58,46 66,46 66,74 58,74" fill="var(--navy)" />
      <defs>
        <linearGradient id="navH" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#6e2f06" />
          <stop offset="0.5" stopColor="#f6bb4f" />
          <stop offset="1" stopColor="#5e2705" />
        </linearGradient>
      </defs>
    </svg>
  );
}