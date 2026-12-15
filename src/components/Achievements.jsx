import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowUpRight,
  Award,
  Trophy,
  Medal,
  Database,
  Cpu,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  FileText,
  ExternalLink,
  Eye,
} from 'lucide-react';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';

const CERTIFICATE_GALLERIES = {
  guvi: {
    title: 'GUVI HCL CERTIFICATES',
    subtitle: 'GUVI & HCL Tech Certification Suite',
    badgeText: '3 VERIFIED CERTS',
    items: [
      {
        id: '01',
        title: 'Java Programming',
        recipient: 'Mohamed Ameer M',
        certNo: '58113S01373759psuy',
        issuedDate: 'October 3, 2026',
        verifyUrl: 'https://www.guvi.in/certificate?id=58113S01373759psuy',
        pdfUrl: '/certificates/guvi-hcl-java.pdf',
        imgUrl: '/certificates/guvi-hcl-java.jpg',
        issuer: 'GUVI HCL & Google for Education Partner',
        accreditation: 'ISO 9001:27001 Certified',
      },
      {
        id: '02',
        title: 'DSA using C',
        recipient: 'Mohamed Ameer M',
        certNo: 'HWw3578201Q31903fo',
        issuedDate: 'October 3, 2026',
        verifyUrl: 'https://www.guvi.in/certificate?id=HWw3578201Q31903fo',
        pdfUrl: '/certificates/guvi-hcl-dsa-c.pdf',
        imgUrl: '/certificates/guvi-hcl-dsa-c.jpg',
        issuer: 'GUVI HCL & Google for Education Partner',
        accreditation: 'ISO 9001:27001 Certified',
      },
      {
        id: '03',
        title: 'DSA using Java',
        recipient: 'Mohamed Ameer M',
        certNo: '11n9M1j03X1DR47069',
        issuedDate: 'October 3, 2026',
        verifyUrl: 'https://www.guvi.in/certificate?id=11n9M1j03X1DR47069',
        pdfUrl: '/certificates/guvi-hcl-dsa-java.pdf',
        imgUrl: '/certificates/guvi-hcl-dsa-java.jpg',
        issuer: 'GUVI HCL & Google for Education Partner',
        accreditation: 'ISO 9001:27001 Certified',
      },
    ],
  },
  anthropic: {
    title: 'ANTHROPIC AI CERTIFICATES',
    subtitle: 'Official Claude & Agentic AI Specializations',
    badgeText: '8 VERIFIED CERTS',
    items: [
      {
        id: '01',
        title: 'AI Fluency for students',
        recipient: 'Mohamed Ameer M',
        bgColor: '#D8D5DE',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        subLogos: ['UCC', 'Ringling College of Art + Design', 'HEA Higher Education Authority', 'National Forum'],
        pdfUrl: '/certificates/anthropic-ai-fluency.pdf',
        issuer: 'Anthropic',
      },
      {
        id: '02',
        title: 'Introduction to Model Context Protocol',
        recipient: 'Mohamed Ameer M',
        bgColor: '#C4D4CD',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        issuedDate: 'April 15, 2026',
        certNo: 'c5wyre2noz3x',
        verifyUrl: 'https://verify.skilljar.com/c/c5wyre2noz3x',
        pdfUrl: '/certificates/anthropic-mcp.pdf',
        issuer: 'Anthropic',
      },
      {
        id: '03',
        title: 'Claude with the Anthropic API',
        recipient: 'Mohamed Ameer M',
        bgColor: '#9FB8D4',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        issuedDate: 'April 27, 2026',
        certNo: 'fbz4g9gka3zy',
        verifyUrl: 'https://verify.skilljar.com/c/fbz4g9gka3zy',
        pdfUrl: '/certificates/anthropic-api.pdf',
        issuer: 'Anthropic',
      },
      {
        id: '04',
        title: 'Introduction to agent skills',
        recipient: 'Mohamed Ameer M',
        bgColor: '#A7C4DE',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        pdfUrl: '/certificates/anthropic-agent-skills.pdf',
        issuer: 'Anthropic',
      },
      {
        id: '05',
        title: 'Claude Code in Action',
        recipient: 'Mohamed Ameer M',
        bgColor: '#879570',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        issuedDate: 'April 15, 2026',
        certNo: 'q8ft9ycrte8m',
        verifyUrl: 'https://verify.skilljar.com/c/q8ft9ycrte8m',
        pdfUrl: '/certificates/anthropic-claude-code.pdf',
        issuer: 'Anthropic',
      },
      {
        id: '06',
        title: 'Introduction to Claude Cowork',
        recipient: 'Mohamed Ameer M',
        bgColor: '#CCD0E0',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        pdfUrl: '/certificates/anthropic-claude-cowork.pdf',
        issuer: 'Anthropic',
      },
      {
        id: '07',
        title: 'AI Fluency: Framework & Foundations',
        recipient: 'Mohamed Ameer M',
        bgColor: '#748353',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        subLogos: ['UCC', 'Ringling College of Art + Design', 'HEA Higher Education Authority', 'National Forum'],
        pdfUrl: '/certificates/anthropic-ai-fluency-framework.pdf',
        issuer: 'Anthropic',
      },
      {
        id: '08',
        title: 'Claude 101',
        recipient: 'Mohamed Ameer M',
        bgColor: '#E4DEC8',
        textColor: '#1A1A1A',
        badgeText: 'CERTIFICATE of COMPLETION',
        subtitle: 'has completed',
        pdfUrl: '/certificates/anthropic-claude-101.pdf',
        issuer: 'Anthropic',
      },
    ],
  },
  nasscom: {
    title: 'NASSCOM GOLD CERTIFICATE',
    subtitle: 'FutureSkills Prime Digital Edge 101',
    badgeText: 'GOLD CATEGORY (70%+)',
    items: [
      {
        id: '01',
        title: 'Digital Edge 101',
        recipient: 'Mohamed Ameer M',
        certNo: 'FSP/2026/3/10277546',
        issuedDate: '26/03/2026',
        verifyUrl: 'https://futureskillsprime.in/',
        pdfUrl: '/certificates/nasscom-digital-edge.pdf',
        imgUrl: '/certificates/nasscom-digital-edge.jpg',
        issuer: 'Ministry of Electronics & IT (MeitY) & NASSCOM IT-ITeS SSC',
        grade: 'Gold Category (Score 70% & above)',
      },
    ],
  },
  nptel: {
    title: 'NPTEL ELITE CERTIFICATES',
    subtitle: 'IIT Madras, IIT Kharagpur & SWAYAM',
    badgeText: '2 ELITE CERTS',
    items: [
      {
        id: '01',
        title: 'The Joy of Computing using Python',
        recipient: 'Mohamed Ameer M',
        certNo: 'NPTEL26CS136S1268401639',
        issuedDate: 'Jul-Oct 2026 (12 week course)',
        verifyUrl: 'https://nptel.ac.in/noc/Ecertificate/?q=NPTEL26CS136S1268401639',
        pdfUrl: '/certificates/nptel-joy-of-computing-python.pdf',
        imgUrl: '/certificates/nptel-joy-of-computing-python.jpg',
        issuer: 'IIT Madras & NPTEL (Funded by MoE, Govt. of India)',
        grade: 'Elite Silver (Score: 79% • 4 Credits)',
      },
      {
        id: '02',
        title: 'Effective Learning for Professional Development',
        recipient: 'Mohamed Ameer M',
        certNo: 'NPTEL26HS03S862000869',
        issuedDate: 'Feb-Apr 2026 (8 week course)',
        verifyUrl: 'https://nptel.ac.in/noc/Ecertificate/?q=NPTEL26HS03S862000869',
        pdfUrl: '/certificates/nptel-professional-development.pdf',
        imgUrl: '/certificates/nptel-professional-development.jpg',
        issuer: 'IIT Kharagpur & NPTEL (Funded by MoE, Govt. of India)',
        grade: 'Elite Silver (Score: 79%)',
      },
    ],
  },
  mongodb: {
    title: 'MONGODB CERTIFICATION',
    subtitle: 'Proof of Completion • MongoDB Skill',
    badgeText: 'VERIFIED SKILL',
    items: [
      {
        id: '01',
        title: 'MongoDB Basics for Students',
        recipient: 'Mohamed Ameer',
        issuedDate: 'July 12, 2026',
        verifyUrl: 'https://www.credly.com/org/mongodb',
        pdfUrl: '/certificates/mongodb-basics-students.pdf',
        imgUrl: '/certificates/mongodb-basics-students.jpg',
        issuer: 'MongoDB, Inc (Raghu Viswanathan, VP Education)',
        grade: 'Proof of Completion • MongoDB Skill Badge',
      },
    ],
  },
  vit: {
    title: 'VIT WORKSHOP CERTIFICATE',
    subtitle: 'School of Civil Engineering • Vellore Institute of Technology',
    badgeText: 'WORKSHOP CERTIFICATE',
    items: [
      {
        id: '01',
        title: 'Artificial Intelligence Applications in Water Resources',
        recipient: 'Mr. M Mohamed Ameer',
        issuedDate: 'March 14, 2026',
        verifyUrl: 'https://vit.ac.in/',
        pdfUrl: '/certificates/vit-workshop-ai-water-resources.pdf',
        imgUrl: '/certificates/vit-workshop-ai-water-resources.jpg',
        issuer: 'VIT Vellore • School of Civil Engineering',
        grade: 'Certificate of Participation',
      },
    ],
  },
};

export default function Achievements() {
  const [activeGalleryKey, setActiveGalleryKey] = useState(null);
  const [activeCertIndex, setActiveCertIndex] = useState(0);
  const [viewMode, setViewMode] = useState('image'); // 'image' | 'card' | 'pdf'

  const currentGallery = activeGalleryKey ? CERTIFICATE_GALLERIES[activeGalleryKey] : null;
  const currentItems = currentGallery ? currentGallery.items : [];
  const activeCert = currentItems[activeCertIndex] || null;

  const handlePrev = useCallback(() => {
    if (!currentItems.length) return;
    setActiveCertIndex((prev) => (prev === 0 ? currentItems.length - 1 : prev - 1));
  }, [currentItems.length]);

  const handleNext = useCallback(() => {
    if (!currentItems.length) return;
    setActiveCertIndex((prev) => (prev === currentItems.length - 1 ? 0 : prev + 1));
  }, [currentItems.length]);

  const handleClose = useCallback(() => {
    setActiveGalleryKey(null);
    setActiveCertIndex(0);
  }, []);

  const openGallery = useCallback((key) => {
    setActiveGalleryKey(key);
    setActiveCertIndex(0);
    const gallery = CERTIFICATE_GALLERIES[key];
    if (gallery && gallery.items[0]?.imgUrl) {
      setViewMode('image');
    } else {
      setViewMode('card');
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (!activeGalleryKey) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') handleClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [activeGalleryKey, handlePrev, handleNext, handleClose]);

  const achievements = [
    // A. Awards & Recognition
    {
      id: '01',
      date: 'AWARD',
      type: 'GOLD',
      category: 'AWARDS & RECOGNITION',
      title: 'NASSCOM Digital Edge 101',
      organization: 'NASSCOM',
      excerpt:
        'Achieved Gold in NASSCOM Digital Edge 101, demonstrating digital readiness, industry skill standards, and excellence in core modern tech disciplines.',
      icon: Trophy,
      galleryKey: 'nasscom',
      badgeLabel: 'CLICK TO VIEW GOLD CERTIFICATE',
    },
    {
      id: '02',
      date: '2 CERTIFICATES',
      type: '2 ELITE CERTS',
      category: 'AWARDS & RECOGNITION',
      title: 'The Joy of Computing using Python & Effective Learning',
      organization: 'NPTEL (IIT Madras & IIT Kharagpur)',
      excerpt:
        'Earned Elite Silver (79% consolidated score) in "The Joy of Computing using Python" (IIT Madras, 12-week course) and "Effective Learning for Professional Development" (IIT Kharagpur) via SWAYAM.',
      icon: Award,
      galleryKey: 'nptel',
      badgeLabel: 'CLICK TO VIEW ALL 2 CERTIFICATES',
    },

    // B. Certifications & Workshops
    {
      id: '03',
      date: '3 CERTIFICATES',
      type: '3 VERIFIED CERTS',
      category: 'CERTIFICATIONS & WORKSHOPS',
      title: 'GUVI HCL Certification',
      organization: 'GUVI & HCL',
      excerpt:
        'Certified across Java Programming, Data Structures & Algorithms using C, and Data Structures & Algorithms using Java through the GUVI & HCL technical initiative.',
      icon: Medal,
      galleryKey: 'guvi',
      badgeLabel: 'CLICK TO VIEW ALL 3 CERTIFICATES',
    },
    {
      id: '04',
      date: 'JUL 12, 2026',
      type: 'VERIFIED SKILL',
      category: 'CERTIFICATIONS & WORKSHOPS',
      title: 'MongoDB Basics for Students',
      organization: 'MongoDB, Inc',
      excerpt:
        'Certified by MongoDB in document-based NoSQL architecture, collection structuring, schema validation, aggregation pipelines, and database operations.',
      icon: Database,
      galleryKey: 'mongodb',
      badgeLabel: 'CLICK TO VIEW CERTIFICATE',
    },
    {
      id: '05',
      date: 'MAR 14, 2026',
      type: 'WORKSHOP',
      category: 'CERTIFICATIONS & WORKSHOPS',
      title: 'AI Applications in Water Resources',
      organization: 'VIT School of Civil Engineering',
      excerpt:
        'Participated in the specialized workshop on Artificial Intelligence Applications in Water Resources conducted at Vellore Institute of Technology (VIT).',
      icon: Cpu,
      galleryKey: 'vit',
      badgeLabel: 'CLICK TO VIEW CERTIFICATE',
    },
    {
      id: '06',
      date: '8 CERTIFICATES',
      type: 'VERIFIED AI CERTS',
      category: 'ANTHROPIC SPECIALIZATION',
      title: 'Anthropic AI Certification Suite',
      organization: 'Anthropic',
      excerpt:
        'Certified by Anthropic across 8 official specializations: Claude 101, Claude Code in Action, Model Context Protocol (MCP), Anthropic API, Claude Cowork, Agent Skills, and AI Fluency.',
      icon: Sparkles,
      galleryKey: 'anthropic',
      badgeLabel: 'CLICK TO VIEW ALL 8 CERTIFICATES',
    },
  ];

  return (
    <section
      id="achievements"
      className="relative w-full bg-[#050505] text-white py-24 sm:py-32 px-6 sm:px-12 overflow-hidden border-t border-white/5 select-none"
    >
      <div className="absolute inset-0 bg-vertical-lines opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Dimensional Section Header Centered Like About Me */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <DimensionalHeading
            tag="05 —— AWARDS & RECOGNITIONS"
            title="ACHIEVEMENTS"
            subtitle="Certified competencies across AI engineering, systems programming, and verified industry specializations."
            align="center"
            theme="dark"
          />
        </div>

        {/* 3D Dimensional Physical Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item) => {
            const Icon = item.icon;
            const hasInteractiveGallery = Boolean(item.galleryKey);

            return (
              <Interactive3DCard
                key={item.id}
                maxTilt={8}
                perspective={850}
                scale={1.03}
                onClick={() => {
                  if (hasInteractiveGallery) {
                    openGallery(item.galleryKey);
                  }
                }}
                className={`p-8 rounded-2xl bg-[#0D0D0D] border transition-colors flex flex-col justify-between shadow-xl cursor-pointer group ${
                  hasInteractiveGallery
                    ? 'border-[#C9B47D]/50 hover:border-[#C9B47D] hover:bg-[#141414] hover:shadow-[0_25px_60px_rgba(201,180,125,0.25)] ring-1 ring-[#C9B47D]/20'
                    : 'border-white/10 hover:border-[#C9B47D]/60 hover:bg-[#121212] hover:shadow-[0_20px_50px_rgba(201,180,125,0.15)]'
                }`}
              >
                <div style={{ transformStyle: 'preserve-3d' }}>
                  <div
                    className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-6"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <span className="text-[#C9B47D] font-bold tracking-wider">{item.category}</span>
                    <div className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                      <Icon className="w-3.5 h-3.5 text-[#C9B47D]" />
                      <span className="text-[10px] tracking-wide font-semibold">{item.type}</span>
                    </div>
                  </div>

                  <h3
                    className="font-condensed text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4 group-hover:text-[#C9B47D] transition-colors leading-snug"
                    style={{
                      transform: 'translateZ(28px)',
                      textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="text-neutral-400 text-sm font-light leading-relaxed mb-6"
                    style={{ transform: 'translateZ(16px)' }}
                  >
                    {item.excerpt}
                  </p>

                  {item.badgeLabel && (
                    <div
                      className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#C9B47D]/10 border border-[#C9B47D]/30 text-[#C9B47D] text-[11px] font-mono tracking-wider mb-2"
                      style={{ transform: 'translateZ(20px)' }}
                    >
                      <Eye className="w-3 h-3" />
                      <span>{item.badgeLabel}</span>
                    </div>
                  )}
                </div>

                <div
                  className="pt-4 border-t border-white/5 flex items-center justify-between"
                  style={{ transform: 'translateZ(26px)' }}
                >
                  <div className="flex flex-col">
                    <span className="font-mono text-xs text-neutral-400 font-medium">{item.organization}</span>
                    <span className="font-mono text-[10px] text-neutral-500 mt-0.5">{item.date}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 group-hover:border-[#C9B47D] group-hover:bg-[#C9B47D] group-hover:text-black group-hover:rotate-45 transition-all">
                    <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                  </div>
                </div>
              </Interactive3DCard>
            );
          })}
        </div>
      </div>

      {/* --- Unified Interactive Certificate Slideshow Modal --- */}
      {activeGalleryKey && activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6 md:p-8 select-none animate-fadeIn"
          onClick={handleClose}
        >
          {/* Main Modal Container */}
          <div
            className="relative w-full max-w-4xl max-h-[94vh] flex flex-col items-center bg-[#0C0C0C] border border-white/15 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] p-4 sm:p-7 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar: Title, Counter & Controls */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-4 mb-3 border-b border-white/10 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="px-3 py-1 rounded-full bg-[#C9B47D]/15 text-[#C9B47D] font-bold tracking-wider">
                  {currentGallery.title}
                </span>
                {currentItems.length > 1 && (
                  <span className="text-neutral-400 font-semibold tracking-widest">
                    {String(activeCertIndex + 1).padStart(2, '0')} / {String(currentItems.length).padStart(2, '0')}
                  </span>
                )}
                <span className="text-neutral-200 font-sans font-medium truncate max-w-[260px] sm:max-w-sm">
                  {activeCert.title}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                {/* View Mode Toggle */}
                {activeCert.imgUrl ? (
                  <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
                    <button
                      onClick={() => setViewMode('image')}
                      className={`px-3 py-1 rounded-full text-[11px] transition-all ${
                        viewMode === 'image' ? 'bg-[#C9B47D] text-black font-bold' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      Image
                    </button>
                    <button
                      onClick={() => setViewMode('pdf')}
                      className={`px-3 py-1 rounded-full text-[11px] transition-all ${
                        viewMode === 'pdf' ? 'bg-[#C9B47D] text-black font-bold' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      PDF
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
                    <button
                      onClick={() => setViewMode('card')}
                      className={`px-3 py-1 rounded-full text-[11px] transition-all ${
                        viewMode === 'card' ? 'bg-[#C9B47D] text-black font-bold' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      Card
                    </button>
                    <button
                      onClick={() => setViewMode('pdf')}
                      className={`px-3 py-1 rounded-full text-[11px] transition-all ${
                        viewMode === 'pdf' ? 'bg-[#C9B47D] text-black font-bold' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      PDF
                    </button>
                  </div>
                )}

                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 hover:border-white/30 text-white flex items-center justify-center transition-all ml-2"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Certificate Display Area with Left & Right Arrows */}
            <div className="relative w-full flex items-center justify-center my-auto py-2">
              {/* Previous Arrow Button */}
              {currentItems.length > 1 && (
                <button
                  onClick={handlePrev}
                  aria-label="Previous certificate"
                  className="absolute left-1 sm:-left-5 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/80 hover:bg-[#C9B47D] text-white hover:text-black border border-white/20 hover:border-[#C9B47D] flex items-center justify-center transition-all shadow-xl hover:scale-105 active:scale-95"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}

              {/* Certificate Canvas / Card / Image / PDF Frame */}
              <div className="w-full max-w-3xl aspect-[1.38/1] rounded-2xl overflow-hidden shadow-2xl relative transition-all duration-300 bg-black/40 flex items-center justify-center">
                {activeCert.imgUrl && viewMode === 'image' ? (
                  /* Authentic Image Viewer */
                  <div className="w-full h-full flex items-center justify-center bg-white/95 p-1 sm:p-2 rounded-2xl overflow-hidden">
                    <img
                      src={activeCert.imgUrl}
                      alt={activeCert.title}
                      className="max-h-full max-w-full object-contain rounded-xl shadow-lg"
                      loading="eager"
                    />
                  </div>
                ) : viewMode === 'card' && !activeCert.imgUrl ? (
                  /* High-Fidelity Official Anthropic Certificate Layout */
                  <div
                    className="w-full h-full p-6 sm:p-10 md:p-12 flex flex-col justify-between border border-black/10 select-none relative"
                    style={{
                      backgroundColor: activeCert.bgColor || '#E4DEC8',
                      color: activeCert.textColor || '#1A1A1A',
                    }}
                  >
                    {/* Top Checkmark Badge */}
                    <div className="flex justify-center w-full">
                      <div className="inline-flex items-center space-x-2 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border border-black/80 text-[10px] sm:text-xs font-mono font-semibold tracking-widest uppercase">
                        <span className="w-4 h-4 rounded-full border border-black flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </span>
                        <span>{activeCert.badgeText || 'CERTIFICATE of COMPLETION'}</span>
                      </div>
                    </div>

                    {/* Center Course & Student Details */}
                    <div className="flex flex-col items-center text-center my-auto py-3">
                      <h3 className="font-editorial text-2xl sm:text-4xl md:text-5xl text-[#141414] mb-2 tracking-normal font-bold">
                        {activeCert.recipient}
                      </h3>
                      <span className="text-xs sm:text-sm text-neutral-700 font-sans mb-3 sm:mb-4 tracking-wide">
                        {activeCert.subtitle || 'has completed'}
                      </span>
                      <h2 className="font-sans font-bold text-xl sm:text-3xl md:text-4xl text-[#0F0F0F] tracking-tight max-w-xl leading-snug">
                        {activeCert.title}
                      </h2>
                    </div>

                    {/* Bottom Row */}
                    <div className="w-full flex items-end justify-between pt-3 border-t border-black/15">
                      <div className="text-left font-mono text-[9px] sm:text-[11px] space-y-0.5 text-neutral-800">
                        {activeCert.issuedDate && <div>Issued: {activeCert.issuedDate}</div>}
                        {activeCert.certNo && <div>Certificate No: {activeCert.certNo}</div>}
                        {activeCert.verifyUrl && (
                          <div className="font-semibold text-black underline mt-0.5">
                            Verified on Skilljar
                          </div>
                        )}
                        {activeCert.subLogos && (
                          <div className="text-[8px] sm:text-[9px] tracking-wider text-neutral-700 font-sans font-medium uppercase mt-1">
                            UCC • RINGLING COLLEGE • HEA • NATIONAL FORUM
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col items-end">
                        <div className="font-sans font-black tracking-[0.2em] text-xs sm:text-base text-black uppercase">
                          ANTHROP\C
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Raw PDF Vector Viewer */
                  <iframe
                    src={`${activeCert.pdfUrl}#toolbar=0&navpanes=0`}
                    title={activeCert.title}
                    className="w-full h-full bg-white border-0"
                  />
                )}
              </div>

              {/* Next Arrow Button */}
              {currentItems.length > 1 && (
                <button
                  onClick={handleNext}
                  aria-label="Next certificate"
                  className="absolute right-1 sm:-right-5 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/80 hover:bg-[#C9B47D] text-white hover:text-black border border-white/20 hover:border-[#C9B47D] flex items-center justify-center transition-all shadow-xl hover:scale-105 active:scale-95"
                >
                  <ChevronRight className="w-6 h-6 stroke-[2.5]" />
                </button>
              )}
            </div>

            {/* Bottom Actions & Links */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10 mt-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={activeCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition-all hover:scale-105"
                >
                  <FileText className="w-3.5 h-3.5 text-[#C9B47D]" />
                  <span>Open Official PDF</span>
                </a>

                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-[#C9B47D]/15 hover:bg-[#C9B47D]/25 border border-[#C9B47D]/40 text-[#C9B47D] text-xs font-mono transition-all hover:scale-105"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Verify Certificate</span>
                  </a>
                )}
              </div>

              {/* Thumbnail / Number Selectors (only if > 1 items), or Credential info */}
              {currentItems.length > 1 ? (
                <div className="flex items-center space-x-2">
                  {currentItems.map((cert, idx) => (
                    <button
                      key={cert.id}
                      onClick={() => setActiveCertIndex(idx)}
                      title={cert.title}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full font-mono text-xs font-bold transition-all flex items-center justify-center ${
                        idx === activeCertIndex
                          ? 'bg-[#C9B47D] text-black ring-2 ring-white scale-110'
                          : 'bg-white/10 text-neutral-400 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-[11px] font-mono text-neutral-400">
                  {activeCert.certNo && (
                    <span className="hidden sm:inline">
                      ID: <span className="text-white font-semibold">{activeCert.certNo}</span>
                    </span>
                  )}
                  {activeCert.grade && (
                    <span className="px-3 py-1 rounded-full bg-[#C9B47D]/15 border border-[#C9B47D]/30 text-[#C9B47D] font-semibold text-[10px] tracking-wide">
                      {activeCert.grade}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
