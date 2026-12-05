import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const pillars = [
  {
    step: "01",
    title: "Source Honestly",
    body: "We buy from twelve origin countries through importers we can name, at prices growers can live on, and we publish what we pay.",
  },
  {
    step: "02",
    title: "Roast With Care",
    body: "Small batches, profiled on the roaster and cupped before release. If a batch disappoints at the table, it never reaches a bag.",
  },
  {
    step: "03",
    title: "Share The Table",
    body: "Culture grows when more people are invited in. Every month we open the cupping room to whoever walks through the door.",
  },
];

export default function Culture() {
  return (
    <section
      id="culture"
      aria-labelledby="culture-heading"
      className="scroll-mt-24 py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="culture-heading"
          align="center"
          eyebrow="How We Work"
          title="Three principles behind every bag."
          description="They are simple on purpose. Simple promises are the ones you can keep — year after year, harvest after harvest."
        />

        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal
              key={pillar.title}
              as="li"
              delay={index * 120}
              className="group relative overflow-hidden rounded-3xl border border-ink-line bg-white/[0.02] p-8 transition-all duration-300 hover:border-gold/40 hover:shadow-card md:p-10"
            >
              <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-8 h-28 w-28 select-none transition-all duration-300 md:h-36 md:w-36"
              >
                <text
                  x="110"
                  y="104"
                  textAnchor="end"
                  className="fill-white/[0.04] font-heading text-[7rem] font-bold transition-colors duration-300 group-hover:fill-gold/10"
                >
                  {pillar.step}
                </text>
              </svg>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-cream">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-muted md:text-base">
                {pillar.body}
              </p>
              <span
                aria-hidden="true"
                className="mt-6 block h-px w-12 bg-gold/60 transition-all duration-300 group-hover:w-20"
              />
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
