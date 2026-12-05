import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";
import useCounter from "../hooks/useCounter.js";

const stats = [
  { value: 12, suffix: "", label: "Origin countries sourced" },
  { value: 480, suffix: "+", label: "Baristas trained & certified" },
  { value: 120, suffix: "", label: "Community cuppings hosted" },
  { value: 98, suffix: "%", label: "Guests who come back" },
];

function StatItem({ value, suffix, label }) {
  const [ref, count] = useCounter(value);

  return (
    <li
      ref={ref}
      className="flex flex-col items-center gap-2 rounded-3xl border border-ink-line bg-white/[0.02] px-6 py-8 text-center transition-colors duration-300 hover:border-gold/40 md:py-10"
    >
      <span className="font-heading text-4xl font-bold tracking-tight text-gold md:text-5xl">
        {count}
        {suffix}
      </span>
      <span className="text-sm text-cream-muted">{label}</span>
    </li>
  );
}

export default function Stats() {
  return (
    <section aria-label="Yuen Company in numbers" className="pb-24 md:pb-32">
      <Container>
        <Reveal>
          <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
