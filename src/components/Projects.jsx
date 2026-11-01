import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Sparkles, CheckCircle2, X, ExternalLink, Eye } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';

function ProjectCard3D({ project, onOpenDetails }) {
  return (
    <Interactive3DCard
      maxTilt={6}
      perspective={1100}
      scale={1.015}
      dataCursor="view"
      className="group rounded-3xl bg-[#0D0D0D] border border-white/10 overflow-hidden hover:border-[#C9B47D]/60 hover:shadow-[0_25px_65px_rgba(201,180,125,0.18)]"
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

            {/* Project Title with 3D Depth */}
            <h3
              onClick={() => onOpenDetails(project)}
              className="font-condensed text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 group-hover:text-[#C9B47D] transition-colors cursor-pointer"
              style={{
                transform: 'translateZ(36px)',
                textShadow: '0 2px 14px rgba(0,0,0,0.6)',
              }}
            >
              {project.title}
            </h3>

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

          {/* Bottom CTA Buttons: Opens Project Modal instead of directly navigating away */}
          <div className="pt-4 flex flex-wrap items-center gap-3" style={{ transform: 'translateZ(42px)' }}>
            <button
              onClick={() => onOpenDetails(project)}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-white text-black font-condensed tracking-wider text-sm font-bold uppercase transition-all duration-300 hover:bg-[#C9B47D] hover:shadow-[0_8px_25px_rgba(201,180,125,0.4)] hover:scale-105 cursor-pointer"
            >
              <span>Explore Details</span>
              <Eye className="w-4 h-4 stroke-[2.5]" />
            </button>

            {project.hasLiveDemo && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center space-x-1.5 px-4 py-3 rounded-full bg-white/5 border border-white/15 text-[#C9B47D] font-mono text-xs uppercase tracking-wider hover:bg-white/10 hover:border-[#C9B47D]/50 transition-all cursor-pointer"
                title="Open Live Website in New Tab"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Visual Preview Media with 3D Depth — Clicking opens details modal */}
        <div className="lg:col-span-7 order-1 lg:order-2" style={{ transform: 'translateZ(24px)', transformStyle: 'preserve-3d' }}>
          <div
            onClick={() => onOpenDetails(project)}
            className="block relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 group-hover:border-[#C9B47D]/50 transition-all aspect-[16/10] shadow-2xl cursor-pointer"
            title="Click to view project details"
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

            {/* Circular Stamp Indicator: Opens Project Details */}
            <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full bg-black/75 backdrop-blur-md border border-[#C9B47D]/40 flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:bg-[#C9B47D] group-hover:text-black transition-all duration-300">
              <Eye className="w-6 h-6 stroke-[2]" />
            </div>
          </div>
        </div>
      </div>
    </Interactive3DCard>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock body scroll and allow ESC key to dismiss modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const projects = [
    {
      id: '01',
      title: 'BloodConnect TN',
      subtitle: 'EMERGENCY DONOR PLATFORM',
      tagline: 'Instant Blood Donor Matching & Emergency Request Pipeline',
      desc: 'A full-stack blood donation platform connecting emergency donors with hospitals in real-time across Tamil Nadu. Built with responsive donor matching, geolocation filters, and instant emergency requests.',
      details: [
        'Real-time geolocation radius search connecting blood banks with eligible nearby donors in seconds.',
        'Emergency broadcast alert system dispatching alerts to matching blood groups.',
        'Live donor availability status toggle and secure donor verification workflows.',
        'Built with Firebase Realtime Database for zero-latency synchronization across hospital dashboards.',
      ],
      tech: ['React', 'Tailwind CSS', 'Vite', 'Firebase', 'Realtime DB'],
      link: 'https://bloodconnect-tn.netlify.app/',
      github: 'https://github.com/mohamedameer192008',
      image: '/projects/bloodconnect.jpg',
      hasLiveDemo: true,
    },
    {
      id: '02',
      title: 'NovaCal — Intelligent Student Calendar',
      subtitle: 'AI SCHEDULE AUTOMATION',
      tagline: 'Automated Academic Workload & Deadline Forecasting Assistant',
      desc: 'An AI-powered academic scheduling assistant built to streamline timetable parsing, assignment deadline alerts, and workload prediction for college students.',
      details: [
        'Automated syllabus and timetable document parsing powered by lightweight NLP models.',
        'Predictive deadline scheduling preventing study burnout through balanced workload distribution.',
        'Multi-calendar export compatible with Google Calendar, Outlook, and Apple iCal formats.',
        'Local FastAPI backend with sub-100ms response times for student offline accessibility.',
      ],
      tech: ['Python', 'FastAPI', 'React', 'Tailwind', 'TensorFlow Lite'],
      link: 'https://github.com/mohamedameer192008',
      github: 'https://github.com/mohamedameer192008',
      image: '/projects/novacal.jpg',
      hasLiveDemo: false,
    },
    {
      id: '03',
      title: 'Factory Guardian — Industrial Vision Defect AI',
      subtitle: 'COMPUTER VISION AUTOMATION',
      tagline: 'High-Precision Automated Assembly Line Defect Detection',
      desc: 'Automated real-time defect monitoring pipeline for factory assembly lines. Utilizes deep learning and OpenCV to detect surface anomalies with 94.6% benchmark precision.',
      details: [
        'Real-time edge computer vision pipeline processing camera frames at 30+ FPS on edge devices.',
        '94.6% benchmark precision detecting surface cracks, missing components, and manufacturing flaws.',
        'Automated anomaly bounding box localization and instant incident reporting.',
        'Containerized architecture with Docker and PyTorch for scalable industrial deployment.',
      ],
      tech: ['Python', 'OpenCV', 'PyTorch', 'FastAPI', 'Docker'],
      link: 'https://github.com/mohamedameer192008',
      github: 'https://github.com/mohamedameer192008',
      image: '/projects/factoryguardian.jpg',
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
            <ProjectCard3D
              key={project.id}
              project={project}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* --- Interactive Project Details Lightbox Modal --- */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 md:p-8 select-none"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#0D0D0D] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 sm:p-7 border-b border-white/10 flex items-center justify-between shrink-0 bg-[#121212]">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs tracking-widest text-[#C9B47D] uppercase font-bold px-3 py-1 rounded-full bg-[#C9B47D]/10 border border-[#C9B47D]/30">
                  PROJECT {selectedProject.id}
                </span>
                <span className="font-mono text-xs tracking-wider text-neutral-400 uppercase hidden sm:inline">
                  {selectedProject.subtitle}
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#C9B47D] hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 flex-1">
              {/* Visual Banner */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-neutral-900 shadow-xl">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 right-4 sm:right-6 flex flex-col">
                  <h3 className="font-condensed text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="font-mono text-xs text-[#C9B47D] mt-1 tracking-wider uppercase">
                    {selectedProject.tagline || selectedProject.subtitle}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div>
                <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase block mb-2 font-semibold">
                  OVERVIEW
                </span>
                <p className="text-neutral-300 font-light text-sm sm:text-base leading-relaxed">
                  {selectedProject.desc}
                </p>
              </div>

              {/* Key Highlights */}
              {selectedProject.details && (
                <div>
                  <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase block mb-3 font-semibold">
                    KEY CAPABILITIES & ARCHITECTURE
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.details.map((detail, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-start space-x-3 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C9B47D] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase block mb-3 font-semibold">
                  TECHNOLOGIES & FRAMEWORKS
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider bg-white/5 border border-white/10 text-neutral-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="p-5 sm:p-6 border-t border-white/10 bg-[#121212] flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div className="flex items-center space-x-3">
                {selectedProject.hasLiveDemo && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#C9B47D] text-black font-condensed tracking-wider text-sm font-bold uppercase transition-all hover:bg-[#DFC692] hover:shadow-[0_4px_20px_rgba(201,180,125,0.4)] cursor-pointer"
                  >
                    <span>Launch Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/15 text-white font-mono text-xs uppercase tracking-wider hover:bg-white/20 transition-all cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-full border border-white/10 text-neutral-400 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
