import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';
import Interactive3DCard from './Interactive3DCard';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#030303] text-white pt-20 pb-12 px-6 sm:px-12 border-t border-white/5 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Giant Watermark Branding with 3D Depth */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between pb-12 border-b border-white/5 gap-8 sm:gap-0">
          <div className="group cursor-default">
            <span
              className="font-signature text-4xl sm:text-6xl text-[#C9B47D] block mb-2 transition-transform duration-300 group-hover:scale-[1.03]"
              style={{
                textShadow:
                  '0 1px 0 #BBA46E, 0 2px 0 #AD955F, 0 3px 0 #9F8550, 0 4px 0 #836732, 0 6px 14px rgba(201, 180, 125, 0.4), 0 12px 24px rgba(0, 0, 0, 0.8)',
              }}
            >
              mohamed ameer M
            </span>
            <p className="font-editorial italic text-neutral-400 text-sm sm:text-base">
              "Dream big, start small, Act now."
            </p>
          </div>

          {/* 3D Interactive Back to Top Pill Button */}
          <Interactive3DCard
            maxTilt={10}
            perspective={600}
            scale={1.05}
            onClick={scrollToTop}
            className="group flex items-center space-x-3 px-5 py-3 rounded-full border border-white/10 hover:border-[#C9B47D] transition-colors bg-[#0D0D0D] cursor-pointer shadow-lg hover:shadow-[0_8px_25px_rgba(201,180,125,0.25)]"
          >
            <span
              className="font-condensed text-xs tracking-widest text-neutral-400 group-hover:text-white uppercase font-bold"
              style={{ transform: 'translateZ(15px)' }}
            >
              BACK TO TOP
            </span>
            <div
              className="w-7 h-7 rounded-full bg-white/5 group-hover:bg-[#C9B47D] group-hover:text-black flex items-center justify-center transition-all"
              style={{ transform: 'translateZ(24px)' }}
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </Interactive3DCard>
        </div>

        {/* Middle Navigation & Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 border-b border-white/5 font-mono text-xs text-neutral-400">
          <div>
            <span className="text-white uppercase font-bold tracking-widest block mb-4">
              ROLE & STUDIES
            </span>
            <p className="text-neutral-400 leading-relaxed font-light">
              Second-Year B.E. Computer Science & Engineering (AI & ML) Student
            </p>
            <p className="text-neutral-500 mt-2">
              K S Rangasamy College of Technology
            </p>
          </div>

          <div>
            <span className="text-white uppercase font-bold tracking-widest block mb-4">
              NAVIGATION
            </span>
            <ul className="space-y-2.5">
              <li><a href="#hero" className="hover:text-[#C9B47D] hover:translate-x-1 inline-block transition-transform duration-200">Hero</a></li>
              <li><a href="#about" className="hover:text-[#C9B47D] hover:translate-x-1 inline-block transition-transform duration-200">About Me</a></li>
              <li><a href="#expertise" className="hover:text-[#C9B47D] hover:translate-x-1 inline-block transition-transform duration-200">Expertise & 3D</a></li>
              <li><a href="#projects" className="hover:text-[#C9B47D] hover:translate-x-1 inline-block transition-transform duration-200">Projects</a></li>
              <li><a href="#achievements" className="hover:text-[#C9B47D] hover:translate-x-1 inline-block transition-transform duration-200">Achievements</a></li>
              <li><a href="#contact" className="hover:text-[#C9B47D] hover:translate-x-1 inline-block transition-transform duration-200">Contact</a></li>
            </ul>
          </div>

          <div>
            <span className="text-white uppercase font-bold tracking-widest block mb-4">
              SOCIAL CONNECT
            </span>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://github.com/mohamedameer-19"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9B47D] hover:translate-x-1 inline-flex items-center space-x-2 transition-transform duration-200"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Profile</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/mohamedameer19/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9B47D] hover:translate-x-1 inline-flex items-center space-x-2 transition-transform duration-200"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:mohamedameer93616326@gmail.com"
                  className="hover:text-[#C9B47D] hover:translate-x-1 inline-flex items-center space-x-2 transition-transform duration-200"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Me</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-white uppercase font-bold tracking-widest block mb-4">
              TECH STACK
            </span>
            <p className="text-neutral-400 leading-relaxed font-light">
              Crafted with React, Three.js, GSAP, Tailwind CSS & Lenis smooth scrolling.
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 gap-4 sm:gap-0">
          <div>
            <span>© 2026 Mohamed Ameer M - All rights reserved.</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>Designed & Engineered for Creative Impact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
