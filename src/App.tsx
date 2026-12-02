import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { useEffect, useState } from "react";
import { CustomCursor } from "./components/effects/CustomCursor";
import { Footer } from "./components/layout/Footer";
import { LoadingScreen } from "./components/layout/LoadingScreen";
import { Navbar } from "./components/layout/Navbar";
import { ContactGrid } from "./components/sections/ContactGrid";
import { Expertise } from "./components/sections/Expertise";
import { FeaturedWork } from "./components/sections/FeaturedWork";
import { Hero } from "./components/sections/Hero";
import { Journey } from "./components/sections/Journey";
import { TechStack } from "./components/sections/TechStack";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      <CustomCursor />
      <div className="ambient-bg" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <div className="relative z-[2]">
          <Navbar />
          <main>
            <Hero />
            <Expertise />
            <Journey />
            <TechStack />
            <FeaturedWork />
            <ContactGrid />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
