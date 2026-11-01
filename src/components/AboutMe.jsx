import React, { useRef, useEffect } from 'react';
import { Code, Sparkles, Terminal, Award } from 'lucide-react';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';
import InteractiveElasticString from './InteractiveElasticString';

export default function AboutMe() {
  const headlineRef = useRef(null);

  const metadata = [
    { label: 'NAME', value: 'Mohamed Ameer M' },
    { label: 'EDUCATION', value: 'B.E. CSE (AI & ML)' },
    { label: 'COLLEGE', value: 'K S Rangasamy College of Technology' },
    { label: 'FOCUS', value: 'Web Dev & AI/ML' },
    { label: 'PROGRAMMING', value: 'C and Python' },
    { label: 'MINDSET', value: 'Always Learning' },
  ];

  // Subtle 3D Perspective Tilt on the Editorial Headline
  useEffect(() => {
    const headline = headlineRef.current;
    if (!headline) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    if (isTouch) return;

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let animId = null;

    const onMouseMove = (e) => {
      const rect = headline.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotX = -normY * 4.5;
      targetRotY = normX * 6;
    };

    const onMouseLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    headline.addEventListener('mousemove', onMouseMove, { passive: true });
    headline.addEventListener('mouseleave', onMouseLeave);

    const loop = () => {
      currentRotX += (targetRotX - currentRotX) * 0.1;
      currentRotY += (targetRotY - currentRotY) * 0.1;
      headline.style.transform = `perspective(900px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translateZ(10px)`;
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => {
      headline.removeEventListener('mousemove', onMouseMove);
      headline.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      id="about"
      className="relative w-full bg-[#050505] text-white py-24 sm:py-32 px-6 sm:px-12 overflow-hidden border-t border-white/5 select-none"
    >
      {/* Background subtle vertical lines */}
      <div className="absolute inset-0 bg-vertical-lines opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Dimensional 3D Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <DimensionalHeading
            tag="02 —— THE PERSON BEHIND THE WORK"
            title="ABOUT ME"
            theme="dark"
          />

          {/* Interactive Elastic String Divider Matching reference_video.mp4 (Pluckable / Bends on hover) */}
          <div className="w-full mt-4 flex items-center justify-center">
            <InteractiveElasticString />
          </div>
        </div>

        {/* Main Content Layout: Photo on Left, Editorial on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Dimensional 3D Profile Card */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <Interactive3DCard
              maxTilt={8}
              perspective={1000}
              scale={1.02}
              className="w-full max-w-md rounded-2xl overflow-hidden bg-[#0D0D0D] border border-white/10 p-3 shadow-2xl hover:border-[#C9B47D]/50 hover:shadow-[0_25px_60px_rgba(201,180,125,0.18)]"
            >
              {/* Image Container with Parallax Depth */}
              <div
                className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#141414]"
                style={{ transform: 'translateZ(18px)', transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/ameer.jpg"
                  alt="Mohamed Ameer M"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top filter grayscale contrast-110 brightness-95 hover:grayscale-0 transition-all duration-500 ease-out"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25 pointer-events-none" />

                {/* Floating Corner Label (Elevated at Z=38px for stereoscopic 3D depth) */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono tracking-widest text-[#C9B47D] flex items-center space-x-1.5 shadow-lg"
                  style={{ transform: 'translateZ(38px)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9B47D] animate-pulse" />
                  <span>MOHAMED AMEER M</span>
                </div>

                {/* Bottom Stats Inside Image */}
                <div
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-neutral-300 font-mono"
                  style={{ transform: 'translateZ(28px)' }}
                >
                  <span className="flex items-center space-x-1">
                    <Code className="w-3.5 h-3.5 text-[#C9B47D]" />
                    <span>AI & ML / WEB DEV</span>
                  </span>
                  <span className="text-[#C9B47D] font-bold">TAMIL NADU</span>
                </div>
              </div>

              {/* Sub-card motto badge */}
              <div
                className="p-4 mt-1 flex items-center justify-between border-t border-white/5"
                style={{ transform: 'translateZ(14px)' }}
              >
                <span className="text-xs text-neutral-400 font-editorial italic">
                  "Dream big, start small, Act now."
                </span>
                <span className="font-mono text-[10px] tracking-widest text-[#C9B47D] uppercase font-bold">
                  ACTIVE 2026
                </span>
              </div>
            </Interactive3DCard>
          </div>

          {/* Right Column: Dimensional Editorial Typography & 3D Stats */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs tracking-[0.25em] text-neutral-400 uppercase flex items-center space-x-2 mb-4">
                <span className="w-6 h-[1px] bg-[#C9B47D]" />
                <span>WHO AM I ?</span>
              </span>

              {/* Large Bold Editorial Headline with 3D Depth & Tilt */}
              <div
                ref={headlineRef}
                className="cursor-default select-none mb-8"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
              >
                <h3
                  className="font-condensed text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] uppercase text-white"
                  style={{
                    transform: 'translateZ(30px)',
                    textShadow:
                      '0 1px 0 #E0E0E0, 0 2px 0 #C4C4C4, 0 3px 0 #A8A8A8, 0 4px 0 #8C8C8C, 0 5px 0 #707070, 0 6px 0 #545454, 0 8px 16px rgba(0,0,0,0.7), 0 16px 30px rgba(0,0,0,0.9)',
                  }}
                >
                  I TURN IDEAS INTO{' '}
                  <span
                    className="text-[#C9B47D]"
                    style={{
                      textShadow:
                        '0 1px 0 #D4C3A3, 0 2px 0 #C9B47D, 0 3px 0 #BBA46E, 0 4px 0 #9F8550, 0 5px 0 #836732, 0 6px 0 #674814, 0 8px 16px rgba(0,0,0,0.7), 0 16px 30px rgba(0,0,0,0.9)',
                    }}
                  >
                    INTELLIGENT
                  </span>{' '}
                  <span className="text-white">DIGITAL</span>{' '}
                  <span
                    className="text-[#C9B47D]"
                    style={{
                      textShadow:
                        '0 1px 0 #D4C3A3, 0 2px 0 #C9B47D, 0 3px 0 #BBA46E, 0 4px 0 #9F8550, 0 5px 0 #836732, 0 6px 0 #674814, 0 8px 16px rgba(0,0,0,0.7), 0 16px 30px rgba(0,0,0,0.9)',
                    }}
                  >
                    EXPERIENCES.
                  </span>
                </h3>
              </div>

              {/* Two Paragraphs with Subtle 3D Inset Borders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 text-neutral-300 font-light text-sm sm:text-base leading-relaxed mb-12">
                <p className="border-l-2 border-[#C9B47D]/50 pl-4 bg-white/[0.015] p-3 rounded-r-xl">
                  I'm <strong className="text-white font-medium">Mohamed Ameer M</strong> — a second-year Computer Science and Engineering (AI & ML) student passionate about technology, problem-solving, and creative development. I enjoy turning ideas into practical digital solutions, exploring new technologies, building projects, and continuously expanding my skills as a developer.
                </p>
                <p className="border-l-2 border-white/20 pl-4 text-neutral-400 bg-white/[0.015] p-3 rounded-r-xl">
                  I believe great technology is built with curiosity, creativity, and attention to detail. From writing code to exploring intelligent solutions, I enjoy understanding how things work and finding better ways to build them. For me, every project is an opportunity to learn, experiment, and create something meaningful.
                </p>
              </div>
            </div>

            {/* Metadata Structured 6-Grid Transformed into Interactive 3D Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-6 border-t border-white/10">
              {metadata.map((item, idx) => (
                <Interactive3DCard
                  key={idx}
                  maxTilt={12}
                  perspective={700}
                  scale={1.04}
                  className="p-4 rounded-xl bg-[#0D0D0D] border border-white/10 hover:border-[#C9B47D]/60 hover:bg-[#121212] transition-colors shadow-lg cursor-pointer"
                >
                  <span
                    className="block font-mono text-[10px] tracking-widest text-[#C9B47D] uppercase mb-1 font-medium"
                    style={{ transform: 'translateZ(12px)' }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="block font-condensed text-sm sm:text-base text-neutral-300 tracking-wider font-normal"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    {item.value}
                  </span>
                </Interactive3DCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
