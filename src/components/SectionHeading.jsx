import Reveal from "./Reveal.jsx";

/** Consistent section header: small gold eyebrow, large heading, optional lead. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start";
  const descriptionClass = align === "center" ? "mx-auto" : "";

  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${alignClass} ${
        align === "center" ? "mx-auto" : ""
      }`}
    >
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="font-display italic font-medium tracking-tight text-cream text-3xl sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className={`text-base leading-relaxed text-cream-muted md:text-lg ${descriptionClass}`}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
