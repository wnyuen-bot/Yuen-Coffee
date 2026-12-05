import { useEffect, useRef, useState } from "react";
import Container from "./Container.jsx";
import BrandMark from "./BrandMark.jsx";

const links = [
  { label: "Story", href: "#story" },
  { label: "Services", href: "#services" },
  { label: "Culture", href: "#culture" },
  { label: "Voices", href: "#voices" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the overlay menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen && panelRef.current) panelRef.current.focus();
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "border-b border-ink-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <Container className="flex h-16 items-center justify-between md:h-20">
          {/* Brand */}
          <a
            href="#main"
            className="group flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            aria-label="Yuen Company — back to top"
          >
            <BrandMark className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-6" />
            <span className="font-heading text-lg font-semibold tracking-tight text-cream md:text-2xl">
              Yuen <span className="text-gold">Company</span>
              <sup className="ml-0.5 text-[0.55em] font-normal text-cream-muted">©</sup>
            </span>
          </a>

          {/* Inline links on wide screens */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-cream-muted transition-colors duration-200 hover:bg-white/5 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Round menu button — always visible, Nutrixa-style */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-line bg-white/[0.04] text-cream transition-colors duration-200 hover:border-gold/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M8 10h8M8 14h8" />
              )}
            </svg>
          </button>
        </Container>
      </header>

      {/* Full-screen overlay menu */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
        ref={panelRef}
        tabIndex={-1}
        className={`fixed inset-0 z-40 bg-ink/95 backdrop-blur-xl transition-opacity duration-400 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-30%] h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]"
        />
        <Container className="relative flex h-full flex-col justify-center pb-16 pt-24">
          <nav aria-label="Menu" className="flex flex-col">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                style={{ transitionDelay: menuOpen ? `${120 + index * 70}ms` : "0ms" }}
                className={`group flex items-baseline gap-5 border-b border-ink-line py-4 transition-all duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:py-5 ${
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="font-heading text-xs font-semibold tracking-[0.25em] text-gold"
                >
                  0{index + 1}
                </span>
                <span className="font-display text-4xl font-medium text-cream transition-colors duration-200 group-hover:text-gold md:text-6xl">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <div
            style={{ transitionDelay: menuOpen ? "520ms" : "0ms" }}
            className={`mt-10 flex flex-wrap items-center gap-6 transition-all duration-500 ${
              menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="rounded-full bg-gold px-8 py-4 text-base font-semibold text-ink shadow-glow transition-colors duration-300 hover:bg-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Explore Our Coffee
            </a>
            <p className="font-display text-lg italic text-cream-muted">
              Coffee makes you fresh.
            </p>
          </div>
        </Container>
      </div>
    </>
  );
}
