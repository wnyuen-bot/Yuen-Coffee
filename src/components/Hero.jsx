import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";

const highlights = ["Roasted weekly in small batches", "First-Friday public cuppings", "12 origins, one standard"];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 md:pt-28"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[130px]" />
        <div className="absolute bottom-0 right-[-10%] h-72 w-72 rounded-full bg-gold/5 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <Container className="relative">
        <div className="flex max-w-3xl flex-col items-start gap-7">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              Est. 2016 — Roastery &amp; Barista School
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1
              id="hero-heading"
              className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-cream sm:text-6xl md:text-7xl"
            >
              Coffee makes
              <br />
              you <span className="text-gold">fresh.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="max-w-xl text-lg leading-relaxed text-cream-muted md:text-xl">
              Yuen Company exists to promote coffee culture — roasting honest
              single-origin beans, training the people who brew them, and
              opening the doors of the cupping table to everyone.
            </p>
          </Reveal>

          <Reveal delay={300} className="flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="rounded-full bg-gold px-8 py-4 text-base font-semibold text-ink shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Explore Our Coffee
            </a>
            <a
              href="#story"
              className="rounded-full border border-cream/20 px-8 py-4 text-base font-medium text-cream transition-all duration-300 hover:border-gold/60 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Read Our Story
            </a>
          </Reveal>

          <Reveal delay={450}>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-cream-muted">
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
        </div>
      </Container>

      {/* Scroll cue */}
      <a
        href="#story"
        aria-label="Scroll to our story"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-pulse rounded-full p-2 text-cream-muted transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:block"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
