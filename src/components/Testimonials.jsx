import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const testimonials = [
  {
    quote:
      "The workshop changed how our whole team pulls shots. Two months later our morning queue got faster and our reviews got better.",
    name: "Mara Chen",
    role: "Owner, Lantern Lane Café",
  },
  {
    quote:
      "I walked in knowing nothing and left able to taste the difference between a washed and natural Ethiopian. That is a genuinely good day.",
    name: "Daniel Okafor",
    role: "Workshop graduate, 2025",
  },
  {
    quote:
      "The subscription is the only one I have kept. Every bag arrives within days of roasting and the tasting notes are actually accurate.",
    name: "Priya Raman",
    role: "Subscriber since 2022",
  },
];

export default function Testimonials() {
  return (
    <section
      id="voices"
      aria-labelledby="voices-heading"
      className="scroll-mt-24 border-t border-ink-line bg-ink-soft/50 py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="voices-heading"
          eyebrow="Voices"
          title="Trusted by the people we serve."
          description="Cafés we consult for, students we train and subscribers we roast for — their words say more than ours."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal
              key={item.name}
              as="li"
              delay={index * 120}
              className="flex flex-col gap-6 rounded-3xl border border-ink-line bg-white/[0.02] p-8 transition-all duration-300 hover:border-gold/40 hover:shadow-card"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8 text-gold/70"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10 7H6.5C4.6 7 3 8.6 3 10.5v1C3 13.4 4.6 15 6.5 15H7v.5C7 17.4 5.9 18.5 4 18.5v2c3 0 5-2 5-5V7zm11 0h-3.5C15.6 7 14 8.6 14 10.5v1c0 1.9 1.6 3.5 3.5 3.5H18v.5c0 1.9-1.1 3-3 3.5v2c3 0 5-2 5-5V7h1z" />
              </svg>
              <blockquote className="text-base leading-relaxed text-cream">
                <p>“{item.quote}”</p>
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 font-heading text-sm font-semibold text-gold"
                >
                  {item.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="text-sm">
                  <span className="block font-semibold text-cream">{item.name}</span>
                  <span className="text-cream-muted">{item.role}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
