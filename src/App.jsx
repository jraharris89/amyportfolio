import React from 'react';
import Hero from './components/Hero';
import MetricsBar from './components/MetricsBar';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-neutral-900">
      <Hero />
      <MetricsBar />
      <Timeline />
      <Skills />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
