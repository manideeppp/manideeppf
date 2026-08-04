import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Footer } from "./components/layout/Footer";
import { LoadingScreen } from "./components/layout/LoadingScreen";
import { Navbar } from "./components/layout/Navbar";
//import { BeyondTheCode } from "./components/sections/BeyondTheCode";
import { ContactGrid } from "./components/sections/ContactGrid";
import { Expertise } from "./components/sections/Expertise";
import { FeaturedWork } from "./components/sections/FeaturedWork";
import { Hero } from "./components/sections/Hero";
import { Journey } from "./components/sections/Journey";
// import { LetsConnect } from "./components/sections/LetsConnect";
////import { Process } from "./components/sections/Process";
// import { Stats } from "./components/sections/Stats";
import { TechStack } from "./components/sections/TechStack";
import { Testimonials } from "./components/sections/Testimonials";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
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
            {/* <Stats /> */}
            <Expertise />
            <Journey />
           
            <FeaturedWork />
            <TechStack />
            {/* <BeyondTheCode /> }
            {/* <Process /> */}
            <Testimonials />
            {/* <LetsConnect /> */}
            <ContactGrid />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
