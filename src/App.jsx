import React, { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Expertise from './components/Expertise';
import WorkTransition from './components/WorkTransition';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  // Optimized smooth scrolling: Snappy on desktop, 100% native on mobile touch
  useEffect(() => {
    // Check for reduced motion or touch device
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    // On touch devices or reduced motion, native scrolling is fastest and zero-lag
    if (prefersReducedMotion || isTouch) return;

    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1.05,
    });
    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#C9B47D] selection:text-black antialiased">
      {/* 120fps hardware-accelerated cursor (auto-disabled on touch) */}
      <CustomCursor />

      {/* Main Content rendered underneath loader for seamless reveal */}
      <div>
        <Navbar isLoaded={loadingComplete} />
        <main>
          <Hero isLoaded={loadingComplete} />
          <AboutMe />
          <Expertise />
          <WorkTransition />
          <Projects />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Intro Loader & Hello Experience Overlay (z-50) */}
      {!loadingComplete && (
        <Loader onComplete={() => setLoadingComplete(true)} />
      )}
    </div>
  );
}
