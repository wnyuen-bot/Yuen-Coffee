import Container from "./Container.jsx";
import BrandMark from "./BrandMark.jsx";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Our Story", href: "#story" },
      { label: "How We Work", href: "#culture" },
      { label: "Voices", href: "#voices" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Specialty Roasting", href: "#services" },
      { label: "Barista Workshops", href: "#services" },
      { label: "Cupping Events", href: "#services" },
      { label: "Café Consulting", href: "#services" },
    ],
  },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10.5 9.5 15 12l-4.5 2.5v-5z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true">
        <path d="M4 4l16 16M20 4 4 20" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink" aria-label="Site footer">
      <Container className="flex flex-col gap-14 py-16 md:py-20">
        {/* Brand + CTA */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <BrandMark className="h-11 w-11" />
            <div>
              <p className="font-heading text-lg font-semibold tracking-tight text-cream">
                Yuen <span className="text-gold">Company</span>
              </p>
              <p className="text-sm text-cream-muted">Coffee makes you fresh.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex w-fit items-center rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-ink shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Explore Our Coffee
          </a>
        </div>

        {/* Link columns */}
        <nav
          aria-label="Footer"
          className="grid gap-10 border-t border-ink-line pt-10 sm:grid-cols-2 md:grid-cols-3"
        >
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                {column.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <a
                      href={link.href}
                      className="text-sm text-cream-muted transition-colors duration-200 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Follow
            </h3>
            <ul className="mt-4 flex gap-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-line text-cream-muted transition-all duration-200 hover:border-gold/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-cream-muted">
              hello@yuencoffee.com
            </p>
          </div>
        </nav>

        {/* Legal */}
        <div className="flex flex-col gap-3 border-t border-ink-line pt-8 text-xs text-cream-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Yuen Company. All rights reserved.</p>
          <p>
            Roasted weekly in the Old Market District ·{" "}
            <span className="text-gold/80">Coffee makes you fresh.</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
