import React, { useState, useRef } from 'react';
import { ArrowUpRight, Terminal, Database, Cpu, Brain } from 'lucide-react';
import TechCanvas3D from './TechCanvas3D';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';

export default function Expertise() {
  const sectionRef = useRef(null);
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      id: '01',
      title: 'Programming Languages',
      desc: 'Writing efficient algorithmic code, procedural systems, and core software logic.',
      skills: ['C', 'Python'],
      icon: Terminal,
    },
    {
      id: '02',
      title: 'Database',
      desc: 'Working with NoSQL document models, collections, and structured database queries.',
      skills: ['MongoDB (Beginner)'],
      icon: Database,
    },
    {
      id: '03',
      title: 'Tools & Platforms',
      desc: 'Version control, intelligent developer environments, AI agent workspaces, and accelerated app generation.',
      skills: ['GitHub', 'VS Code', 'Google AI Studio', 'Antigravity', 'Lovable'],
      icon: Cpu,
    },
    {
      id: '04',
      title: 'Development',
      desc: 'Creating modern responsive web experiences and architecting practical AI-powered applications.',
      skills: ['Web Development', 'AI-powered Application Development'],
      icon: Brain,
    },
  ];

  const techPills = [
    'C',
    'PYTHON',
    'MONGODB',
    'GITHUB',
    'VS CODE',
    'GOOGLE AI STUDIO',
    'ANTIGRAVITY',
    'LOVABLE',
  ];

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="relative w-full bg-[#050505] text-white pt-20 sm:pt-28 pb-8 sm:pb-12 px-6 sm:px-12 overflow-hidden border-t border-white/5 select-none"
    >
      {/* Background subtle vertical lines */}
      <div className="absolute inset-0 bg-vertical-lines opacity-30 pointer-events-none z-0" />

      {/* 3D WebGL Technology Canvas (Spans entire section, active ONLY within section bounds) */}
      <TechCanvas3D containerRef={sectionRef} />

      <div className="max-w-7xl mx-auto w-full relative z-20">
        {/* Dimensional 3D Section Header Centered Like About Me */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-16">
          <DimensionalHeading
            tag="03 —— DISCIPLINES & CAPABILITIES"
            title="MY EXPERTISE"
            theme="dark"
            align="center"
          />
        </div>

        {/* 2-Column Layout matching Reference Video Frame 00:59 - 01:14 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Description & 3D Tech Pills */}
          <div className="lg:col-span-5 pointer-events-auto">
            <p className="text-neutral-200 text-base sm:text-lg font-light leading-relaxed mb-6">
              I turn ideas into practical digital solutions through <strong className="text-[#C9B47D] font-normal">programming, artificial intelligence, and creative thinking</strong>.
            </p>

            <p className="text-neutral-400 text-sm font-light leading-relaxed mb-8">
              I explore C, Python, and AI technologies to develop useful projects, solve real-world problems, and continuously grow as a developer.
            </p>

            {/* 3D Interactive Technology Filter Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {techPills.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider bg-[#0d0d0d] border border-white/10 text-neutral-300 hover:border-[#C9B47D] hover:text-[#C9B47D] hover:shadow-[0_4px_16px_rgba(201,180,125,0.25)] hover:-translate-y-1 transition-all duration-200 cursor-default"
                  style={{ willChange: 'transform' }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Compact Interactive 3D Service Cards */}
          <div className="lg:col-span-7 pointer-events-auto">
            <div className="space-y-3 max-w-xl lg:ml-auto">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <Interactive3DCard
                    key={service.id}
                    maxTilt={6}
                    perspective={900}
                    scale={1.02}
                    className="group p-3.5 sm:p-4 rounded-xl bg-[#0c0c0c]/95 border border-white/10 hover:border-[#C9B47D]/60 hover:bg-[#121212] transition-colors cursor-pointer shadow-lg hover:shadow-[0_15px_40px_rgba(201,180,125,0.16)]"
                  >
                    <div className="flex items-start justify-between" style={{ transformStyle: 'preserve-3d' }}>
                      <div className="flex items-start space-x-3 sm:space-x-4" style={{ transformStyle: 'preserve-3d' }}>
                        <span
                          className="font-mono text-xs tracking-widest text-neutral-500 group-hover:text-[#C9B47D] transition-colors mt-1 font-bold"
                          style={{ transform: 'translateZ(18px)' }}
                        >
                          {service.id}
                        </span>

                        <div
                          className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 group-hover:border-[#C9B47D] group-hover:text-[#C9B47D] group-hover:scale-110 transition-all shrink-0"
                          style={{ transform: 'translateZ(26px)' }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>

                        <div style={{ transformStyle: 'preserve-3d' }}>
                          <h3
                            className="font-condensed text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#C9B47D] transition-colors"
                            style={{
                              transform: 'translateZ(30px)',
                              textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                            }}
                          >
                            {service.title}
                          </h3>
                          <p
                            className="text-xs font-light text-neutral-400 group-hover:text-neutral-200 transition-colors mt-1 max-w-md leading-snug"
                            style={{ transform: 'translateZ(16px)' }}
                          >
                            {service.desc}
                          </p>
                          {/* Skill Tags */}
                          <div className="flex flex-wrap gap-1.5 mt-2.5" style={{ transform: 'translateZ(20px)' }}>
                            {service.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 text-neutral-300 group-hover:border-[#C9B47D]/50 group-hover:text-[#C9B47D] transition-colors"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div
                        className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 group-hover:border-[#C9B47D] group-hover:bg-[#C9B47D] group-hover:text-black group-hover:rotate-45 transition-all duration-200 shrink-0 ml-3"
                        style={{ transform: 'translateZ(34px)' }}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                      </div>
                    </div>
                  </Interactive3DCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
