import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";

/** Single glossy bean floating above the moon — the golden-capsule analogue. */
function FloatingBean({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="moon-bean" cx="0.35" cy="0.3" r="1">
          <stop offset="0" stopColor="#C68B44" />
          <stop offset="0.5" stopColor="#8B5522" />
          <stop offset="1" stopColor="#5B3315" />
        </radialGradient>
      </defs>
      <g transform="translate(60 60) rotate(-28)">
        <ellipse rx="44" ry="30" fill="url(#moon-bean)" />
        <path
          d="M-25 -13 C -12 4 12 4 25 -13"
          fill="none"
          stroke="#3F2410"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <ellipse cx="-16" cy="-12" rx="14" ry="8" fill="#EFC489" opacity="0.6" />
      </g>
    </svg>
  );
}

/** Tiny upward sparkline for the stats circle. */
function Sparkline({ className = "" }) {
  return (
    <svg viewBox="0 0 160 64" aria-hidden="true" className={className}>
      <path
        d="M6 50 C 40 46 52 24 78 22 S 128 34 154 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="text-cream/70"
      />
      <circle cx="78" cy="22" r="5" fill="#F0C244" />
    </svg>
  );
}

function Avatar({ initials, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-moon-deep font-heading text-sm font-semibold text-cream ${className}`}
    >
      {initials}
    </span>
  );
}

export default function Moon() {
  return (
    <section
      id="moon"
      aria-labelledby="moon-heading"
      className="relative overflow-hidden pt-16 md:pt-24"
    >
      <Container className="relative">
        {/* Floating stat circles */}
        <Reveal className="absolute left-0 top-8 hidden xl:block">
          <div className="flex h-64 w-64 flex-col items-center justify-center gap-4 rounded-full border border-white/15 bg-white/[0.02] p-8 text-center">
            <p className="text-sm leading-snug text-cream-muted">
              Loved for fresher
              <br />
              mornings
            </p>
            <span className="flex -space-x-3">
              <Avatar initials="MC" />
              <Avatar initials="DO" className="translate-x-1" />
            </span>
            <p className="flex items-center gap-1.5 font-heading text-sm font-semibold text-cream">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-gold" fill="currentColor" aria-hidden="true">
                <path d="M10 1.5 12.2 7l5.8.4-4.5 3.8 1.5 5.6L10 13.7 5 16.8l1.5-5.6L2 7.4 7.8 7 10 1.5z" />
              </svg>
              4.9
            </p>
          </div>
        </Reveal>

        <Reveal delay={150} className="absolute right-0 top-4 hidden xl:block">
          <div className="flex h-72 w-72 flex-col items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.02] p-10 text-center">
            <p className="font-display text-6xl font-medium text-cream">98%</p>
            <p className="text-sm leading-snug text-cream-muted">
              fresher mornings,
              <br />
              on repeat
            </p>
            <Sparkline className="mt-1 h-14 w-36" />
          </div>
        </Reveal>
      </Container>

      {/* Moon sphere rising out of the mist */}
      <div className="relative mt-6 h-[400px] overflow-hidden sm:h-[500px] md:h-[620px]">
        <div
          className="absolute left-1/2 top-10 aspect-square w-[170vw] max-w-[1350px] -translate-x-1/2 rounded-full shadow-moon"
          style={{
            background:
              "radial-gradient(circle at 50% 16%, #8FB2E0 0%, #5E86BF 30%, #3A5A94 55%, #243E6B 78%, #1A2F55 100%)",
          }}
          aria-hidden="true"
        >
          {/* faint craters */}
          <span className="absolute left-[22%] top-[14%] h-16 w-16 rounded-full bg-white/10 blur-md" />
          <span className="absolute right-[26%] top-[24%] h-24 w-24 rounded-full bg-ink/10 blur-lg" />
          <span className="absolute left-[40%] top-[38%] h-10 w-10 rounded-full bg-white/10 blur-md" />

          {/* Centre message */}
          <div className="absolute inset-x-0 top-[10%] flex flex-col items-center gap-4 px-6 text-center md:top-[12%]">
            <h2
              id="moon-heading"
              className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl"
            >
              Coffee designed
              <br />
              for fresh mornings
            </h2>
            <p className="max-w-md text-base text-white/85 md:text-lg">
              Supports slow starts and clear heads — naturally.
            </p>
          </div>
        </div>

        {/* Bean resting on top of the moon */}
        <FloatingBean className="absolute left-1/2 top-10 w-20 -translate-x-1/2 -translate-y-1/2 rotate-6 drop-shadow-[0_16px_32px_rgba(0,0,0,0.5)] md:w-28" />

        {/* Mist across the horizon */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-56">
          <div className="absolute bottom-16 left-[6%] h-28 w-[30rem] -translate-x-1/4 rounded-full bg-cream/15 blur-3xl" />
          <div className="absolute bottom-6 right-[4%] h-24 w-[26rem] rounded-full bg-cream/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-20 w-[46rem] -translate-x-1/2 rounded-full bg-moon-light/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
