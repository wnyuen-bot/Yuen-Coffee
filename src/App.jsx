import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Moon from "./components/Moon.jsx";
import Story from "./components/Story.jsx";
import Stats from "./components/Stats.jsx";
import Services from "./components/Services.jsx";
import Culture from "./components/Culture.jsx";
import Testimonials from "./components/Testimonials.jsx";
import CtaBanner from "./components/CtaBanner.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-ink font-body text-cream selection:bg-gold selection:text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Moon />
        <Story />
        <Stats />
        <Services />
        <Culture />
        <Testimonials />
        <CtaBanner />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
