import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";
import HeroProduct from "./HeroProduct.jsx";

// Deterministic pseudo-random star field (stable across renders/builds).
const starRand = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const STARS = Array.from({ length: 72 }, (_, i) => ({
  left: starRand(i + 1) * 100,
  top: starRand(i + 51) * 68,
  size: 1 + starRand(i + 101) * 1.9,
  delay: starRand(i + 151) * 4,
  bright: starRand(i + 201) > 0.82,
}));

const highlights = ["Roasted weekly in small batches", "First-Friday public cuppings", "12 origins, one standard"];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Night sky */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-moon-mid/20 blur-[140px]" />
        <div className="absolute right-[-12%] top-[35%] h-96 w-96 rounded-full bg-moon-deep/30 blur-[120px]" />
        {STARS.map((star, i) => (
          <span
            key={i}
            className={`absolute animate-pulse rounded-full ${
              star.bright ? "bg-cream/90" : "bg-cream/40"
            }`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <Container className="relative flex min-h-[100svh] flex-col justify-center pb-8 pt-28 md:pt-32">
        <Reveal className="self-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-cream-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Est. 2016 — Roastery &amp; Barista School
          </p>
        </Reveal>

        {/* Split editorial headline */}
        <Reveal delay={100}>
          <h1
            id="hero-heading"
            className="mt-4 flex flex-col items-center gap-1 font-display italic font-medium leading-[0.95] tracking-tight text-cream md:mt-0 md:flex-row md:items-end md:justify-between md:gap-6"
          >
            <span className="text-7xl sm:text-8xl md:text-[5.5rem] lg:text-[7.5rem] xl:text-[9.5rem] md:-translate-y-4">
              Calm
            </span>
            <span
              aria-hidden="true"
              className="hidden md:block h-2 w-24 rounded-full bg-gold/70 md:mb-10"
            />
            <span className="text-7xl sm:text-8xl md:text-[5.5rem] lg:text-[7.5rem] xl:text-[9.5rem] md:translate-y-2">
              mornings
            </span>
          </h1>
        </Reveal>

        {/* Product with overlapping circular CTA */}
        <div className="relative mx-auto -mt-4 w-full max-w-md sm:max-w-lg md:-mt-24 md:max-w-2xl">
          <Reveal delay={200}>
            <HeroProduct className="w-full drop-shadow-[0_48px_80px_rgba(0,0,0,0.55)]" />
          </Reveal>
          <Reveal delay={380} className="absolute -right-1 bottom-4 md:right-[2%] md:bottom-[14%]">
            <a
              href="#services"
              className="flex h-32 w-32 items-center justify-center rounded-full bg-cream p-5 text-center text-sm font-semibold leading-snug text-ink shadow-soft transition-all duration-300 hover:scale-105 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:h-44 md:w-44 md:text-base"
            >
              Explore Our Coffee
            </a>
          </Reveal>
        </div>

        <Reveal delay={480} className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-cream-muted md:text-xl">
            Small-batch roasts, honest sourcing and barista craft — the calm
            way to wake up fresh.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-cream-muted">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4 text-gold"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M10 1.5 12.2 7l5.8.4-4.5 3.8 1.5 5.6L10 13.7 5 16.8l1.5-5.6L2 7.4 7.8 7 10 1.5z" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
