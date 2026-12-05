import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-6 w-6",
};

const services = [
  {
    number: "01",
    title: "Specialty Roasting",
    description:
      "Single-origin lots roasted weekly in small batches, with clear roast dates and tasting notes on every bag.",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <ellipse cx="12" cy="12" rx="6" ry="9" transform="rotate(-30 12 12)" />
        <path d="M8.6 5.6c3.8 3 2.9 9.9 6.7 12.9" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Barista Workshops",
    description:
      "Hands-on training from espresso fundamentals to latte art — small classes, real machines, plenty of practice.",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M12 4 3 8l9 4 9-4-9-4z" />
        <path d="M6.5 10v4.5c0 1.6 2.5 2.7 5.5 2.7s5.5-1.1 5.5-2.7V10" />
        <path d="M21 8.5V14" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Public Cupping Events",
    description:
      "Monthly open tables where newcomers and regulars taste origins side by side and learn to describe what they find.",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-5z" />
        <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
        <path d="M8 7c0-1.5 1.5-1.5 1.5-3M12 7c0-1.5 1.5-1.5 1.5-3" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Café Consulting",
    description:
      "Menu design, bar layout, supplier sourcing and staff training for new cafés — from first sketch to first service.",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M4 20h16" />
        <path d="M7 16v-5M12 16V8M17 16v-8" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Bean Subscriptions",
    description:
      "A tailored monthly delivery that follows your taste — lighter and floral or deep and chocolatey, always fresh.",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M20 12a8 8 0 1 1-2.3-5.6" />
        <path d="M20 4v4.4h-4.4" />
        <path d="M4 16h4.5" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Private Tastings",
    description:
      "Curated cupping sessions for teams, celebrations and clients — hosted at our table or brought to your space.",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M4 20c0-3 2.4-5 5-5s5 2 5 5" />
        <path d="M16 4.6a3 3 0 0 1 0 6.8M21 20c0-2.4-1.7-4.3-3.9-4.8" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-t border-ink-line bg-ink-soft/50 py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow="What We Do"
          title="Six ways into the world of coffee."
          description="Whether you want to drink better, brew better or build a café of your own, there is a table for you here."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              as="li"
              delay={(index % 3) * 100}
              className="group relative flex flex-col gap-5 rounded-3xl border border-ink-line bg-white/[0.02] p-8 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold/40 hover:bg-white/[0.04] hover:shadow-card focus-within:border-gold/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold/20">
                  {service.icon}
                </span>
                <span
                  className="font-heading text-xs font-semibold tracking-[0.2em] text-cream-muted"
                  aria-hidden="true"
                >
                  {service.number}
                </span>
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold tracking-tight text-cream">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                  {service.description}
                </p>
              </div>
              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-gold opacity-0 transition-all duration-300 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold group-hover:opacity-100"
                aria-label={`Ask us about ${service.title}`}
              >
                Ask about this
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </a>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
