import React from "react";
import Hero from "./components/Hero";
// import MetricsBar from "./components/MetricsBar"; // Backup - kept for future use
import Timeline from "./components/Timeline";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Aurora from "./components/Aurora";
import GradientAnimation from "./components/GradientAnimation";
// import WavyBackground from "./components/WavyBackground"; // Backup - kept for future use

function App() {
  return (
    /* This main div provides the base white color */
    <div className="relative min-h-screen bg-white">
      {/* The background effect covers the whole scrollable area */}
      <Aurora />

      {/* Every section below must have bg-transparent to see the orbs */}
      <main className="relative z-10">
        <Hero />
        <Timeline />
        <Skills />
        <Testimonials />
        <About />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
