import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const beliefs = [
  {
    title: "Coffee is a culture, not a commodity",
    body: "Every bean carries a place, a season and a family behind it. We treat each cup as a story worth telling properly.",
  },
  {
    title: "Knowledge should be shared openly",
    body: "From first-time brewers to working baristas, we teach what we practice — no gatekeeping, no jargon without explanation.",
  },
  {
    title: "Fresh is a standard, not a slogan",
    body: "Small batches roasted weekly, clear roast dates on every bag, and brewing advice that actually fits your kitchen.",
  },
];

export default function Story() {
  return (
    <section id="story" aria-labelledby="story-heading" className="scroll-mt-24 py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Visual */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-4xl border border-ink-line bg-ink-soft shadow-soft">
              {/* Stylised cup artwork */}
              <div
                aria-hidden="true"
                className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-ink-soft via-ink to-[#171208]"
              >
                <div className="absolute left-8 top-8 h-40 w-40 rounded-full bg-gold/10 blur-[70px]" />
                <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full border border-gold/15" />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-40 w-40 text-gold md:h-48 md:w-48"
                >
                  <path d="M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-5z" />
                  <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
                  <path d="M8 7c0-1.5 1.5-1.5 1.5-3M12 7c0-1.5 1.5-1.5 1.5-3" />
                </svg>
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-ink-line px-6 py-5">
                <div>
                  <p className="font-heading text-sm font-semibold text-cream">
                    Yuen Roastery Floor
                  </p>
                  <p className="text-xs text-cream-muted">
                    Every batch logged, dated and tasted before it ships
                  </p>
                </div>
                <span className="rounded-full border border-gold/30 px-3 py-1 text-xs font-semibold text-gold">
                  Est. 2016
                </span>
              </figcaption>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <SectionHeading
              id="story-heading"
              eyebrow="Our Story"
              title="Promoting coffee culture, one honest cup at a time."
              description="Yuen Company began with a simple frustration: great coffee was everywhere, but the culture around it belonged to almost no one. So we set out to change that — sourcing directly from growers, roasting in small batches, and teaching anyone curious enough to taste the difference."
            />
            <div className="flex flex-col divide-y divide-ink-line rounded-3xl border border-ink-line bg-white/[0.02]">
              {beliefs.map((belief, index) => (
                <Reveal
                  key={belief.title}
                  delay={index * 100}
                  className="flex gap-4 p-6"
                >
                  <span className="font-heading text-sm font-semibold text-gold" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-cream">
                      {belief.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream-muted">
                      {belief.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
