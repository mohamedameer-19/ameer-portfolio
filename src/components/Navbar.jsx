import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ isLoaded = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [hasAppeared, setHasAppeared] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setHasAppeared(true);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  // Fallback safety
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasAppeared(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  // High-performance IntersectionObserver instead of scroll event listener
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    // Observe when Hero leaves the top of viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When hero is mostly visible, navbar is cream/dark
        // When hero leaves viewport, navbar transitions to dark/gold
        setIsScrolledPastHero(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.15,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#projects' },
    { name: 'ABOUT', href: '#about' },
    { name: 'ACHIEVEMENTS', href: '#achievements' },
    { name: 'EXPERTISE', href: '#expertise' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const handleLinkClick = (href) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (!element) return;

    if (window.lenis) {
      window.lenis.scrollTo(element, {
        duration: 0.5,
        offset: -20,
      });
    } else {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Main Navigation Bar */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-700 px-6 sm:px-12 py-5 sm:py-6 flex items-center justify-between pointer-events-auto ${
          isScrolledPastHero
            ? 'bg-[#050505]/85 backdrop-blur-md text-white border-b border-white/5'
            : 'bg-transparent text-neutral-900'
        }`}
        style={{
          transform: hasAppeared ? 'translateY(0)' : 'translateY(-30px)',
          opacity: hasAppeared ? 1 : 0,
        }}
      >
        {/* Left: Handwritten script logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (window.lenis) {
              window.lenis.scrollTo(0, { duration: 0.5 });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="font-signature text-3xl sm:text-4xl tracking-wide hover:opacity-80 transition-opacity flex items-center"
        >
          <span className={isScrolledPastHero ? 'text-[#C9B47D]' : 'text-[#0A0A0A]'}>
            ameer
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-10 lg:space-x-12">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.href)}
              className={`font-condensed text-base tracking-[0.18em] transition-all relative py-1 group ${
                isScrolledPastHero
                  ? 'text-neutral-300 hover:text-[#C9B47D]'
                  : 'text-neutral-800 hover:text-black font-semibold'
              }`}
            >
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C9B47D] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Right: Hamburger Toggle Button */}
        <div className="flex items-center">
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className={`p-2 transition-transform duration-200 hover:scale-105 active:scale-95 ${
              isScrolledPastHero ? 'text-white' : 'text-neutral-900'
            }`}
          >
            <Menu className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
          </button>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <div
        className={`fixed inset-0 z-50 bg-[#050505] text-white flex flex-col justify-between p-8 sm:p-14 transition-opacity duration-200 ease-out ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-signature text-2xl sm:text-3xl text-[#C9B47D]">
            mohamed ameer
          </span>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="p-3 rounded-full border border-neutral-800 hover:border-[#C9B47D] text-neutral-400 hover:text-white transition-all"
          >
            <X className="w-6 h-6 stroke-[2]" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center space-y-5 sm:space-y-6 my-auto">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.href)}
              className="font-condensed font-bold text-2xl sm:text-3xl md:text-4xl tracking-[0.2em] text-white hover:text-[#C9B47D] transition-all duration-300 uppercase select-none hover:scale-105 relative group py-1"
            >
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#C9B47D] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-neutral-900 text-xs text-neutral-400 font-mono tracking-wider space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-6">
            <a
              href="https://github.com/mohamedameer-19"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C9B47D] flex items-center space-x-1"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://www.linkedin.com/in/mohamedameer19/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C9B47D] flex items-center space-x-1"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="mailto:mohamedameer93616326@gmail.com"
              className="hover:text-[#C9B47D] flex items-center space-x-1"
            >
              <span>EMAIL</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div>
            <span>SECOND-YEAR B.E. CSE (AI & ML) • KSRCT</span>
          </div>
        </div>
      </div>
    </>
  );
}
