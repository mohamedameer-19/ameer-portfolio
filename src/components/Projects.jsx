import React, { useState, useRef } from 'react';
import { ArrowUpRight, Droplet, Sparkles, BarChart3, Globe } from 'lucide-react';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';
import ProjectsCanvas3D from './ProjectsCanvas3D';
import { GithubIcon } from './SocialIcons';

function ProjectCard3D({ project }) {
  const Icon = project.icon;

  const handleOpenProject = (e) => {
    if (e?.target?.closest('a') || e?.target?.closest('button')) return;
    window.open(project.link, '_blank', 'noopener,noreferrer');
  };

  return (
    <Interactive3DCard
      maxTilt={8}
      perspective={950}
      scale={1.02}
      dataCursor="view"
      onClick={handleOpenProject}
      className="group rounded-2xl bg-[#0c0c0c]/95 border border-white/10 overflow-hidden hover:border-[#C9B47D]/60 hover:bg-[#121212] transition-colors cursor-pointer shadow-lg hover:shadow-[0_20px_55px_rgba(201,180,125,0.18)]"
    >
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center p-5 sm:p-6 lg:p-7"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Left Column: Compact Expertise-Styled 3D Project Info */}
        <div
          className="lg:col-span-6 flex flex-col justify-between h-full order-2 lg:order-1"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div style={{ transformStyle: 'preserve-3d' }}>
            {/* Numbered Index + Icon Box + Live Status Pill */}
            <div
              className="flex items-center justify-between gap-2 mb-3.5"
              style={{ transform: 'translateZ(20px)' }}
            >
              <div className="flex items-center space-x-2.5 min-w-0">
                <span className="font-mono text-xs tracking-widest text-neutral-500 group-hover:text-[#C9B47D] transition-colors font-bold">
                  {project.id}
                </span>
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 group-hover:border-[#C9B47D] group-hover:text-[#C9B47D] group-hover:scale-110 transition-all shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] tracking-wider text-neutral-400 uppercase truncate">
                  {project.subtitle}
                </span>
              </div>

              {project.hasLiveDemo && (
                <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono tracking-widest text-emerald-400 uppercase shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>LIVE</span>
                </span>
              )}
            </div>

            {/* Project Title with 3D Depth */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group-hover:text-[#C9B47D] transition-colors"
            >
              <h3
                className="font-condensed text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-2.5 group-hover:text-[#C9B47D] transition-colors"
                style={{
                  transform: 'translateZ(34px)',
                  textShadow: '0 2px 14px rgba(0,0,0,0.55)',
                }}
              >
                {project.title}
              </h3>
            </a>

            {/* Description */}
            <p
              className="text-neutral-400 group-hover:text-neutral-200 font-light text-xs sm:text-sm leading-relaxed mb-4 transition-colors"
              style={{ transform: 'translateZ(18px)' }}
            >
              {project.desc}
            </p>

            {/* Compact Tech Pills matching Expertise Pill Styling */}
            <div className="flex flex-wrap gap-1.5 mb-5" style={{ transform: 'translateZ(24px)' }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 text-neutral-300 group-hover:border-[#C9B47D]/50 group-hover:text-[#C9B47D] transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Actions: Compact Live Project CTA + GitHub Repo Link */}
          <div
            className="pt-3.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2.5"
            style={{ transform: 'translateZ(38px)' }}
          >
            <div className="flex items-center gap-2.5">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white text-black font-condensed tracking-wider text-xs font-bold uppercase transition-all duration-300 hover:bg-[#C9B47D] hover:shadow-[0_8px_25px_rgba(201,180,125,0.4)] hover:scale-105"
              >
                <span>{project.hasLiveDemo ? 'Live Project' : 'View Project'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View source code on GitHub"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:border-[#C9B47D]/60 hover:text-[#C9B47D] font-mono text-[11px] tracking-wider uppercase transition-all duration-200"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Code</span>
                </a>
              )}
            </div>

            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 group-hover:border-[#C9B47D] group-hover:bg-[#C9B47D] group-hover:text-black group-hover:rotate-45 transition-all duration-200 shrink-0 hidden sm:flex">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
            </div>
          </div>
        </div>

        {/* Right Column: Compact Framed Browser Showcase in 3D Space */}
        <div
          className="lg:col-span-6 order-1 lg:order-2"
          style={{ transform: 'translateZ(28px)', transformStyle: 'preserve-3d' }}
        >
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl overflow-hidden bg-[#080808] border border-white/10 group-hover:border-[#C9B47D]/45 transition-all shadow-2xl cursor-pointer"
            title="Open live project"
          >
            {/* Minimalist Browser Chrome Bar */}
            <div className="px-3.5 py-2 bg-[#111113] border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center space-x-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-rose-400/70 transition-colors" />
                <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-amber-300/70 transition-colors" />
                <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-emerald-400/70 transition-colors" />
              </div>

              <div className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-black/50 border border-white/5 text-[10px] font-mono text-neutral-400 group-hover:text-[#C9B47D] transition-colors truncate max-w-[220px]">
                <Globe className="w-2.5 h-2.5 shrink-0 text-[#C9B47D]/70" />
                <span className="truncate">{project.domain}</span>
              </div>

              <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase hidden sm:inline">
                {project.category}
              </span>
            </div>

            {/* Preview Screenshot */}
            <div className="relative aspect-[16/9] bg-neutral-900 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-75 group-hover:opacity-35 transition-opacity" />

              <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-black/75 backdrop-blur-md border border-[#C9B47D]/40 flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:bg-[#C9B47D] group-hover:text-black group-hover:rotate-45 transition-all duration-300">
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </a>
        </div>
      </div>
    </Interactive3DCard>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('ALL');

  const projects = [
    {
      id: '01',
      title: 'BloodConnect TN',
      subtitle: 'EMERGENCY DONOR PLATFORM',
      category: 'FULL STACK',
      domain: 'blood-connect-tn.vercel.app',
      desc: 'A full-stack blood donation platform connecting emergency donors with hospitals in real-time across Tamil Nadu. Built with responsive donor matching, geolocation filters, and instant emergency requests.',
      tech: ['React', 'Tailwind CSS', 'Vite', 'Firebase', 'Realtime DB'],
      link: 'https://blood-connect-tn.vercel.app',
      repoUrl: 'https://github.com/mohamedameer-19/BloodConnectTN',
      image: '/projects/bloodconnect.jpg',
      hasLiveDemo: true,
      icon: Droplet,
    },
    {
      id: '02',
      title: 'NovaCal — Smart Averages for Students',
      subtitle: 'ACADEMIC CALCULATION ENGINE',
      category: 'ACADEMIC TOOLS',
      domain: 'novacal-iota.vercel.app',
      desc: 'An intuitive academic calculation engine designed for students to evaluate subject-wise marks, compute weighted semester averages, and track progress toward academic milestones.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM Engine', 'Data Analytics'],
      link: 'https://novacal-iota.vercel.app/',
      repoUrl: 'https://github.com/mohamedameer-19/NovaCal',
      image: '/projects/novacal.jpg',
      hasLiveDemo: true,
      icon: Sparkles,
    },
    {
      id: '03',
      title: 'Apex — Student Analytics & Grade Calculator',
      subtitle: 'ACADEMIC PERFORMANCE DASHBOARD',
      category: 'ACADEMIC TOOLS',
      domain: 'apex-calculator-two.vercel.app',
      desc: 'A responsive web application and academic analytics platform built to calculate student averages, track multi-subject grade trends, and generate comprehensive class performance reports.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM API', 'LocalStorage'],
      link: 'https://apex-calculator-two.vercel.app/',
      repoUrl: 'https://github.com/mohamedameer-19/Apex---Calculator',
      image: '/projects/apexcalculator.jpg',
      hasLiveDemo: true,
      icon: BarChart3,
    },
  ];

  const categories = ['ALL', 'FULL STACK', 'ACADEMIC TOOLS'];

  const filteredProjects =
    activeCategory === 'ALL'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full bg-[#050505] text-white py-20 sm:py-28 px-6 sm:px-12 overflow-hidden border-t border-white/5 select-none"
    >
      {/* Background subtle vertical lines matching Expertise */}
      <div className="absolute inset-0 bg-vertical-lines opacity-30 pointer-events-none z-0" />

      {/* 3D WebGL Floating Project Cubes & Rings (Matching My Expertise 3D Backdrop) */}
      <ProjectsCanvas3D containerRef={sectionRef} />

      <div className="max-w-5xl mx-auto relative z-20">
        {/* Dimensional Section Header Centered Like Expertise & About Me */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <DimensionalHeading
            tag="04 —— SELECTED PROJECTS"
            title="FEATURED"
            highlight="WORK"
            subtitle="Production applications, creative frontend systems, and AI engineering solutions engineered for real impact."
            align="center"
            theme="dark"
          />

          {/* Interactive Filter Pills Matching Expertise Pill Aesthetics */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-7">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'ALL'
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-200 border ${
                    isActive
                      ? 'bg-[#C9B47D] text-black border-[#C9B47D] font-bold shadow-[0_6px_20px_rgba(201,180,125,0.3)]'
                      : 'bg-[#0d0d0d] border-white/10 text-neutral-300 hover:border-[#C9B47D] hover:text-[#C9B47D] hover:-translate-y-0.5'
                  }`}
                >
                  {category} (0{count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Sleeker 3D Project Cards Stack */}
        <div className="space-y-6 sm:space-y-8">
          {filteredProjects.map((project) => (
            <ProjectCard3D key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
