import React, { useState, useRef } from 'react';
import { ArrowUpRight, Terminal, Database, Cpu, Brain } from 'lucide-react';
import TechCanvas3D from './TechCanvas3D';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';

export default function Expertise() {
  const sectionRef = useRef(null);
  const [activeService, setActiveService] = useState(null);
  const [activeTech, setActiveTech] = useState(null);
  const [isPinned, setIsPinned] = useState(false);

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
    { label: 'C', serviceId: '01', skillMatch: 'C' },
    { label: 'PYTHON', serviceId: '01', skillMatch: 'Python' },
    { label: 'MONGODB', serviceId: '02', skillMatch: 'MongoDB (Beginner)' },
    { label: 'GITHUB', serviceId: '03', skillMatch: 'GitHub' },
    { label: 'VS CODE', serviceId: '03', skillMatch: 'VS Code' },
    { label: 'GOOGLE AI STUDIO', serviceId: '03', skillMatch: 'Google AI Studio' },
    { label: 'ANTIGRAVITY', serviceId: '03', skillMatch: 'Antigravity' },
    { label: 'LOVABLE', serviceId: '03', skillMatch: 'Lovable' },
  ];

  const handleTechSelect = (pill) => {
    if (isPinned && activeTech === pill.label) {
      setIsPinned(false);
      setActiveTech(null);
      setActiveService(null);
    } else {
      setIsPinned(true);
      setActiveTech(pill.label);
      setActiveService(pill.serviceId);
    }
  };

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
              {techPills.map((pill) => {
                const isSelected = activeTech === pill.label;
                return (
                  <button
                    key={pill.label}
                    type="button"
                    onMouseEnter={() => {
                      if (!isPinned) {
                        setActiveTech(pill.label);
                        setActiveService(pill.serviceId);
                      }
                    }}
                    onMouseLeave={() => {
                      if (!isPinned) {
                        setActiveTech(null);
                        setActiveService(null);
                      }
                    }}
                    onClick={() => handleTechSelect(pill)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#C9B47D] text-black border-[#C9B47D] font-bold shadow-[0_6px_20px_rgba(201,180,125,0.35)] -translate-y-1'
                        : 'bg-[#0d0d0d] border-white/10 text-neutral-300 hover:border-[#C9B47D] hover:text-[#C9B47D] hover:shadow-[0_4px_16px_rgba(201,180,125,0.25)] hover:-translate-y-1'
                    }`}
                    style={{ willChange: 'transform' }}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Compact Interactive 3D Service Cards */}
          <div className="lg:col-span-7 pointer-events-auto">
            <div className="space-y-3 max-w-xl lg:ml-auto">
              {services.map((service) => {
                const Icon = service.icon;
                const isHighlighted = activeService === service.id;

                return (
                  <Interactive3DCard
                    key={service.id}
                    maxTilt={6}
                    perspective={900}
                    scale={1.02}
                    onClick={() => {
                      setIsPinned(false);
                      setActiveTech(null);
                      setActiveService((prev) => (prev === service.id && isPinned ? null : prev === service.id ? null : service.id));
                    }}
                    className={`group p-3.5 sm:p-4 rounded-xl transition-all cursor-pointer border ${
                      isHighlighted
                        ? 'bg-[#14120d] border-[#C9B47D] shadow-[0_18px_45px_rgba(201,180,125,0.25)] ring-1 ring-[#C9B47D]/30'
                        : 'bg-[#0c0c0c]/95 border-white/10 hover:border-[#C9B47D]/60 hover:bg-[#121212] shadow-lg hover:shadow-[0_15px_40px_rgba(201,180,125,0.16)]'
                    }`}
                  >
                    <div className="flex items-start justify-between" style={{ transformStyle: 'preserve-3d' }}>
                      <div className="flex items-start space-x-3 sm:space-x-4" style={{ transformStyle: 'preserve-3d' }}>
                        <span
                          className={`font-mono text-xs tracking-widest transition-colors mt-1 font-bold ${
                            isHighlighted ? 'text-[#C9B47D]' : 'text-neutral-500 group-hover:text-[#C9B47D]'
                          }`}
                          style={{ transform: 'translateZ(18px)' }}
                        >
                          {service.id}
                        </span>

                        <div
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all shrink-0 ${
                            isHighlighted
                              ? 'bg-[#C9B47D]/15 border-[#C9B47D] text-[#C9B47D] scale-110'
                              : 'bg-white/5 border-white/10 text-neutral-300 group-hover:border-[#C9B47D] group-hover:text-[#C9B47D] group-hover:scale-110'
                          }`}
                          style={{ transform: 'translateZ(26px)' }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>

                        <div style={{ transformStyle: 'preserve-3d' }}>
                          <h3
                            className={`font-condensed text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                              isHighlighted ? 'text-[#C9B47D]' : 'text-white group-hover:text-[#C9B47D]'
                            }`}
                            style={{
                              transform: 'translateZ(30px)',
                              textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                            }}
                          >
                            {service.title}
                          </h3>
                          <p
                            className={`text-xs font-light transition-colors mt-1 max-w-md leading-snug ${
                              isHighlighted ? 'text-neutral-200' : 'text-neutral-400 group-hover:text-neutral-200'
                            }`}
                            style={{ transform: 'translateZ(16px)' }}
                          >
                            {service.desc}
                          </p>
                          {/* Skill Tags */}
                          <div className="flex flex-wrap gap-1.5 mt-2.5" style={{ transform: 'translateZ(20px)' }}>
                            {service.skills.map((skill) => {
                              const activePillObj = techPills.find((p) => p.label === activeTech);
                              const isSkillMatched = activePillObj?.skillMatch === skill;
                              return (
                                <span
                                  key={skill}
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider border transition-colors ${
                                    isSkillMatched
                                      ? 'bg-[#C9B47D] text-black border-[#C9B47D] font-bold'
                                      : isHighlighted
                                      ? 'bg-white/5 border-[#C9B47D]/60 text-[#C9B47D]'
                                      : 'bg-white/5 border-white/10 text-neutral-300 group-hover:border-[#C9B47D]/50 group-hover:text-[#C9B47D]'
                                  }`}
                                >
                                  {skill}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 shrink-0 ml-3 ${
                          isHighlighted
                            ? 'border-[#C9B47D] bg-[#C9B47D] text-black rotate-45'
                            : 'border-white/10 text-neutral-400 group-hover:border-[#C9B47D] group-hover:bg-[#C9B47D] group-hover:text-black group-hover:rotate-45'
                        }`}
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
