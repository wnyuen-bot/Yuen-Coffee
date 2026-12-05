/**
 * Stylised product illustration for the hero: frosted-glass jar of beans
 * on a driftwood branch, lit by moonlight. Pure SVG — no image assets.
 */
export default function HeroProduct({ className = "" }) {
  return (
    <svg
      viewBox="0 0 640 520"
      role="img"
      aria-label="Illustration of a Yuen Company jar of roasted coffee beans standing on a driftwood branch"
      className={className}
    >
      <defs>
        <linearGradient id="jp-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2E6EF" />
          <stop offset="0.45" stopColor="#A7AFC2" />
          <stop offset="1" stopColor="#6B7387" />
        </linearGradient>
        <linearGradient id="jp-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B3D68" stopOpacity="0.85" />
          <stop offset="1" stopColor="#1B2B52" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="jp-label" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6EFE2" />
          <stop offset="1" stopColor="#E4D9C4" />
        </linearGradient>
        <linearGradient id="jp-branch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A3557" />
          <stop offset="1" stopColor="#131E3A" />
        </linearGradient>
        <radialGradient id="jp-bean" cx="0.35" cy="0.3" r="1">
          <stop offset="0" stopColor="#A96F35" />
          <stop offset="0.55" stopColor="#7C4A1F" />
          <stop offset="1" stopColor="#5B3315" />
        </radialGradient>
        <radialGradient id="jp-glow" cx="0.5" cy="0.4" r="0.65">
          <stop offset="0" stopColor="#4E77B4" stopOpacity="0.4" />
          <stop offset="1" stopColor="#4E77B4" stopOpacity="0" />
        </radialGradient>
        <clipPath id="jp-clip">
          <rect x="212" y="150" width="216" height="238" rx="26" />
        </clipPath>
      </defs>

      {/* Moonlight glow behind the jar */}
      <ellipse cx="320" cy="240" rx="300" ry="240" fill="url(#jp-glow)" />

      {/* Driftwood branch */}
      <path
        d="M8 432c96-38 208-20 306-6 96 13 206 8 318-30v96c-108 34-224 26-318 12-98-14-206-6-306 22z"
        fill="url(#jp-branch)"
      />
      <ellipse cx="120" cy="468" rx="26" ry="9" fill="#0F1830" opacity="0.7" />
      <ellipse cx="470" cy="452" rx="18" ry="6" fill="#0F1830" opacity="0.6" />

      {/* Jar lid */}
      <rect x="206" y="88" width="228" height="66" rx="18" fill="url(#jp-lid)" />
      <rect x="206" y="106" width="228" height="4" fill="#8A93A8" opacity="0.7" />
      <rect x="206" y="126" width="228" height="4" fill="#79808F" opacity="0.7" />
      <ellipse cx="320" cy="90" rx="114" ry="14" fill="#DDE2EC" />

      {/* Jar body — frosted glass */}
      <rect x="212" y="150" width="216" height="242" rx="26" fill="url(#jp-glass)" />

      {/* Beans inside (clipped to the glass) */}
      <g clipPath="url(#jp-clip)">
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => {
            const x = 236 + col * 42 + (row % 2) * 20;
            const y = 186 + row * 52;
            const rot = ((row * 5 + col * 7) % 6) * 15 - 35;
            return (
              <g key={`${row}-${col}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
                <ellipse rx="19" ry="13" fill="url(#jp-bean)" />
                <path
                  d="M-11 -5 C -5 1 5 1 11 -5"
                  fill="none"
                  stroke="#4A2A10"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <ellipse cx="-7" cy="-5" rx="6" ry="3" fill="#D9A05B" opacity="0.55" />
              </g>
            );
          })
        )}
        <rect x="212" y="150" width="216" height="242" fill="#1B2B52" opacity="0.28" />
      </g>

      {/* Label band */}
      <rect x="212" y="288" width="216" height="86" fill="url(#jp-label)" />
      <text
        x="320"
        y="330"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="700"
        fontSize="34"
        letterSpacing="10"
        fill="#1E2C4F"
      >
        YUEN
      </text>
      <text
        x="320"
        y="356"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="500"
        fontSize="13"
        letterSpacing="4"
        fill="#4A5880"
      >
        SMALL BATCH ROAST
      </text>

      {/* Glass highlights */}
      <rect x="228" y="164" width="14" height="212" rx="7" fill="#B9C4DC" opacity="0.5" />
      <rect x="404" y="170" width="7" height="200" rx="4" fill="#0E1930" opacity="0.45" />

      {/* Scattered beans + a coffee cherry at the base */}
      <g transform="translate(150 468) rotate(-24)">
        <ellipse rx="24" ry="16" fill="url(#jp-bean)" />
        <path d="M-13 -6 C -6 2 6 2 13 -6" fill="none" stroke="#4A2A10" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="-8" cy="-6" rx="7" ry="4" fill="#D9A05B" opacity="0.5" />
      </g>
      <g transform="translate(196 492) rotate(40)">
        <ellipse rx="18" ry="12" fill="url(#jp-bean)" />
        <path d="M-10 -4 C -5 2 5 2 10 -4" fill="none" stroke="#4A2A10" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform="translate(488 470) rotate(18)">
        <circle r="15" fill="#B4453A" />
        <ellipse cx="-5" cy="-5" rx="6" ry="4" fill="#E98377" opacity="0.8" />
        <path d="M0 -14 C 4 -22 12 -24 16 -22" fill="none" stroke="#3E5C33" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
