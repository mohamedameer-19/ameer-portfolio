import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';

function ProjectCard3D({ project }) {
  const handleOpenProject = (e) => {
    // If the click is already on an anchor tag, let default link action fire
    if (e?.target?.closest('a')) return;
    window.open(project.link, '_blank', 'noopener,noreferrer');
  };

  return (
    <Interactive3DCard
      maxTilt={6}
      perspective={1100}
      scale={1.015}
      dataCursor="view"
      onClick={handleOpenProject}
      className="group rounded-3xl bg-[#0D0D0D] border border-white/10 overflow-hidden hover:border-[#C9B47D]/60 hover:shadow-[0_25px_65px_rgba(201,180,125,0.18)] cursor-pointer"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12" style={{ transformStyle: 'preserve-3d' }}>
        {/* Left Column: Project Info in 3D Space */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full order-2 lg:order-1" style={{ transformStyle: 'preserve-3d' }}>
          <div style={{ transformStyle: 'preserve-3d' }}>
            {/* Top meta tags */}
            <div className="flex items-center space-x-3 mb-4" style={{ transform: 'translateZ(18px)' }}>
              <span className="font-mono text-xs tracking-widest text-[#C9B47D] uppercase font-bold">
                PROJECT {project.id}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
              <span className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
                {project.subtitle}
              </span>
            </div>

            {/* Project Title with 3D Depth (Direct click to project website) */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group-hover:text-[#C9B47D] transition-colors"
            >
              <h3
                className="font-condensed text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 group-hover:text-[#C9B47D] transition-colors"
                style={{
                  transform: 'translateZ(36px)',
                  textShadow: '0 2px 14px rgba(0,0,0,0.6)',
                }}
              >
                {project.title}
              </h3>
            </a>

            {/* Description */}
            <p
              className="text-neutral-300 font-light text-sm sm:text-base leading-relaxed mb-6"
              style={{ transform: 'translateZ(18px)' }}
            >
              {project.desc}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 mb-8" style={{ transform: 'translateZ(26px)' }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-neutral-300 group-hover:border-[#C9B47D]/30 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom CTA Button: Directly opens project website */}
          <div className="pt-4 flex items-center space-x-4" style={{ transform: 'translateZ(42px)' }}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white text-black font-condensed tracking-wider text-sm font-bold uppercase transition-all duration-300 hover:bg-[#C9B47D] hover:shadow-[0_8px_25px_rgba(201,180,125,0.4)] hover:scale-105"
            >
              <span>{project.hasLiveDemo ? 'Live Project' : 'View on GitHub'}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Right Column: Visual Preview Media with 3D Depth (Direct click to project website) */}
        <div className="lg:col-span-7 order-1 lg:order-2" style={{ transform: 'translateZ(24px)', transformStyle: 'preserve-3d' }}>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 group-hover:border-[#C9B47D]/40 transition-all aspect-[16/10] shadow-2xl cursor-pointer"
            title="Open project website"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Gradient Sheen */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />

            {/* Circular Stamp Indicator with Arrow */}
            <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full bg-black/75 backdrop-blur-md border border-[#C9B47D]/40 flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:bg-[#C9B47D] group-hover:text-black transition-all duration-300">
              <ArrowUpRight className="w-6 h-6 stroke-[2.5]" />
            </div>
          </a>
        </div>
      </div>
    </Interactive3DCard>
  );
}

export default function Projects() {
  const projects = [
    {
      id: '01',
      title: 'BloodConnect TN',
      subtitle: 'EMERGENCY DONOR PLATFORM',
      desc: 'A full-stack blood donation platform connecting emergency donors with hospitals in real-time across Tamil Nadu. Built with responsive donor matching, geolocation filters, and instant emergency requests.',
      tech: ['React', 'Tailwind CSS', 'Vite', 'Firebase', 'Realtime DB'],
      link: 'https://blood-connect-tn.vercel.app',
      image: '/projects/bloodconnect.jpg',
      hasLiveDemo: true,
    },
    {
      id: '02',
      title: 'NovaCal — Smart Averages for Students',
      subtitle: 'ACADEMIC CALCULATION ENGINE',
      desc: 'An intuitive academic calculation engine designed for students to evaluate subject-wise marks, compute weighted semester averages, and track progress toward academic milestones.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM Engine', 'Data Analytics'],
      link: 'https://github.com/mohamedameer-19/NovaCal',
      image: '/projects/novacal.jpg',
      hasLiveDemo: false,
    },
    {
      id: '03',
      title: 'Apex — Student Analytics & Grade Calculator',
      subtitle: 'ACADEMIC PERFORMANCE DASHBOARD',
      desc: 'A responsive web application and academic analytics platform built to calculate student averages, track multi-subject grade trends, and generate comprehensive class performance reports.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM API', 'LocalStorage'],
      link: 'https://github.com/mohamedameer-19/Apex---Calculator',
      image: '/projects/apexcalculator.jpg',
      hasLiveDemo: false,
    },
  ];

  return (
    <section
      id="projects"
      className="relative w-full bg-[#050505] text-white py-24 sm:py-32 px-6 sm:px-12 overflow-hidden border-t border-white/5 select-none"
    >
      <div className="absolute inset-0 bg-vertical-lines opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Dimensional Section Header Centered Like About Me */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <DimensionalHeading
            tag="04 —— SELECTED PROJECTS"
            title="FEATURED"
            highlight="WORK"
            subtitle="Production applications, creative frontend systems, and AI engineering solutions engineered for real impact."
            align="center"
            theme="dark"
          />
        </div>

        {/* 3D Project Cards Stack */}
        <div className="space-y-12 sm:space-y-16">
          {projects.map((project) => (
            <ProjectCard3D key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
