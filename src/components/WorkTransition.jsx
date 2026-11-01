import React, { useRef, useState } from 'react';
import WorkCanvas3D from './WorkCanvas3D';

export default function WorkTransition() {
  const containerRef = useRef(null);
  const [activeTech, setActiveTech] = useState('React JS');

  const techTags = ['HTML', 'CSS', 'JavaScript', 'React JS', 'Lenis', 'GSAP', 'Firebase'];

  const marqueeItems = [
    'MOTION DESIGN',
    'UI / UX DESIGN',
    'INTERACTIVE WEB',
    'CREATIVE DEVELOPMENT',
    'AI & ML SOLUTIONS',
    '3D WEB EXPERIENCES',
    'FRONTEND ENGINEERING',
    'PERFORMANCE OPTIMIZATION'
  ];

  return (
    <div
      ref={containerRef}
      id="work"
      className="relative w-full bg-[#050505] text-white pt-6 sm:pt-8 pb-12 sm:pb-16 overflow-hidden border-t border-b border-white/5 select-none"
    >
      {/* Background Subtle Grid Pattern matching Reference Video */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none z-0" />

      {/* Floating Technology Labels at the top (Matching Reference Video Frame 01:17 - 01:23) */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 flex items-center justify-center space-x-6 sm:space-x-10 mb-8 overflow-x-auto no-scrollbar pointer-events-auto">
        {techTags.map((tech) => (
          <button
            key={tech}
            onMouseEnter={() => setActiveTech(tech)}
            onClick={() => setActiveTech(tech)}
            className={`font-mono text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 py-1.5 px-3 rounded-full ${
              activeTech === tech
                ? 'text-[#D4C3A3] font-bold scale-105 bg-white/5 shadow-[0_0_16px_rgba(212,195,163,0.3)]'
                : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      {/* Center Subtitle & Pin Drop Indicator (Matching Reference Recording) */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center mb-2 pointer-events-none">
        <span className="font-condensed text-xs sm:text-sm tracking-[0.35em] text-[#D4C3A3] uppercase">
          SCROLL TO EXPLORE MY
        </span>
        <div className="flex flex-col items-center mt-2.5">
          <div className="w-[1.5px] h-6 bg-[#D4C3A3]" />
          <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-[#D4C3A3] bg-[#050505] -mt-0.5" />
        </div>
      </div>

      {/* REAL SOLID 3D EXTRUDED MELTING "WORK" CANVAS (THREE.JS WEBGL) */}
      <div className="relative z-20 w-full flex flex-col items-center justify-center overflow-hidden">
        <WorkCanvas3D containerRef={containerRef} />

        {/* Subtitle directly underneath 3D WORK: "MY WORK" */}
        <div className="mt-2 sm:mt-4 flex flex-col items-center pointer-events-none">
          <span
            className="font-condensed text-xl sm:text-2xl md:text-3xl tracking-[0.3em] text-[#C9B47D] font-black uppercase"
            style={{
              textShadow:
                '0 1px 0 #D4C3A3, 0 2px 0 #C9B47D, 0 3px 0 #BBA46E, 0 4px 0 #9F8550, 0 5px 0 #836732, 0 6px 0 #674814, 0 8px 16px rgba(0,0,0,0.7), 0 16px 30px rgba(0,0,0,0.9)',
            }}
          >
            MY WORK
          </span>
        </div>
      </div>

      {/* Bottom Marquee Infinite Ticker with plus sign separator (Matching Reference Video Frame 01:20) */}
      <div className="relative z-20 w-full mt-10 py-3.5 bg-[#0a0a0a] border-t border-b border-white/5 overflow-hidden flex items-center whitespace-nowrap pointer-events-auto">
        <div className="inline-flex items-center space-x-8 animate-marquee font-condensed tracking-[0.25em] text-xs sm:text-sm text-neutral-400 uppercase">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="hover:text-[#D4C3A3] transition-colors cursor-default">{item}</span>
              <span className="text-[#D4C3A3] font-bold text-sm sm:text-base">+</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marquee {
          animation: marquee 24s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
}
