import { useState } from "react";
import Container from "./Container.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const topics = [
  "Public cupping event",
  "Barista workshop",
  "Bean subscription",
  "Private tasting",
  "Café consulting",
  "Something else",
];

const inputClasses =
  "w-full rounded-2xl border border-ink-line bg-white/[0.03] px-4 py-3 text-base text-cream placeholder:text-cream-muted/70 transition-colors duration-200 focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/30";

const details = [
  {
    label: "Visit",
    value: "18 Lantern Lane, Old Market District",
  },
  {
    label: "Write",
    value: "hello@yuencoffee.com",
    href: "mailto:hello@yuencoffee.com",
  },
  {
    label: "Call",
    value: "+1 (555) 014-8216",
    href: "tel:+15550148216",
  },
  {
    label: "Cupping room hours",
    value: "Tue–Sun, 9:00–18:00 · First Fridays until late",
  },
];

const initialForm = { name: "", email: "", topic: topics[0], message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    // Simulated delivery — wire this to your API or form service.
    window.setTimeout(() => setStatus("sent"), 900);
  };

  const resetForm = () => {
    setForm(initialForm);
    setStatus("idle");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-ink-line bg-ink-soft/50 py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="contact-heading"
          eyebrow="Get In Touch"
          title="Say hello — we will put the kettle on."
          description="Questions about a workshop, wholesale beans or your first cupping? Send a note and a real person will reply within one business day."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          {/* Contact details */}
          <Reveal className="flex flex-col gap-8">
            <ul className="flex flex-col gap-6">
              {details.map((item) => (
                <li key={item.label} className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-base text-cream transition-colors duration-200 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-base text-cream">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>

            <div className="overflow-hidden rounded-3xl border border-ink-line">
              <div
                aria-hidden="true"
                className="relative flex h-44 items-center justify-center bg-gradient-to-br from-ink-soft to-[#14213F]"
              >
                <div className="absolute h-28 w-28 rounded-full border border-gold/25" />
                <div className="absolute h-40 w-40 rounded-full border border-gold/10" />
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-gold" />
                </span>
              </div>
              <p className="border-t border-ink-line px-6 py-4 text-sm text-cream-muted">
                Old Market District — two minutes from the tram stop, look for
                the gold cup.
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={150}>
            {status === "sent" ? (
              <div
                role="status"
                className="flex h-full min-h-[24rem] flex-col items-center justify-center gap-5 rounded-3xl border border-gold/30 bg-white/[0.02] p-10 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8"
                    aria-hidden="true"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <h3 className="font-heading text-2xl font-semibold text-cream">
                  Thank you, {form.name.split(" ")[0] || "friend"}.
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-cream-muted md:text-base">
                  Your message is on its way. We reply within one business day —
                  usually sooner if the roaster is between batches.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-full border border-cream/20 px-6 py-3 text-sm font-medium text-cream transition-colors duration-200 hover:border-gold/60 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 rounded-3xl border border-ink-line bg-white/[0.02] p-6 md:p-8"
                aria-label="Contact form"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="text-sm font-medium text-cream">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={update("name")}
                      className={inputClasses}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="text-sm font-medium text-cream">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={update("email")}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-topic" className="text-sm font-medium text-cream">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={update("topic")}
                    className={`${inputClasses} appearance-none`}
                  >
                    {topics.map((topic) => (
                      <option key={topic} value={topic} className="bg-ink text-cream">
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-sm font-medium text-cream">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows="5"
                    placeholder="Tell us what you are curious about…"
                    value={form.message}
                    onChange={update("message")}
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-semibold text-ink shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {status === "sending" ? (
                    <>
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" className="stroke-ink/25" strokeWidth="4" />
                        <path
                          d="M22 12a10 10 0 0 0-10-10"
                          className="stroke-ink"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>

                <p role="note" className="text-xs text-cream-muted/80">
                  We use your details only to reply. No newsletters, no sharing,
                  no noise.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
