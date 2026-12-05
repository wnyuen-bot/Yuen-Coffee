import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";

export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-heading" className="py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl border border-gold/25 bg-gradient-to-br from-[#1a160c] via-ink-soft to-ink px-8 py-16 text-center shadow-soft md:px-16 md:py-20">
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[100px]"
            />

            <div className="relative flex flex-col items-center gap-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                Join The Table
              </p>
              <h2
                id="cta-heading"
                className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-5xl"
              >
                The next cupping table has a seat with your name on it.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-cream-muted md:text-lg">
                Come taste what fresh really means — no experience needed, no
                jargon required. Just coffee, honestly made.
              </p>
              <a
                href="#contact"
                className="mt-2 rounded-full bg-gold px-10 py-4 text-base font-semibold text-ink shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Explore Our Coffee
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
