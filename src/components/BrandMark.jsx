/** Yuen Company logo mark: a minimal gold coffee cup on ink. */
export default function BrandMark({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="64" height="64" rx="16" className="fill-gold/10" />
      <path
        d="M18 26h22v10a10 10 0 0 1-10 10h-2a10 10 0 0 1-10-10V26z"
        className="fill-gold"
      />
      <path
        d="M41 28h3a5 5 0 0 1 0 10h-3"
        className="stroke-gold"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M25 13c0 4 3 4 3 8M32 13c0 4 3 4 3 8"
        className="stroke-cream"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
