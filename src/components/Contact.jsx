import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Copy, Check, AlertCircle } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';
import confetti from 'canvas-confetti';
import DimensionalHeading from './DimensionalHeading';
import Interactive3DCard from './Interactive3DCard';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [needsActivation, setNeedsActivation] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);

  const contactEmail = 'mohamedameer93616326@gmail.com';

  const handleCopyEmail = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(
      formData.name ? `Portfolio Inquiry from ${formData.name}` : 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError('');
    setNeedsActivation(false);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Inquiry from ${formData.name}`,
          _replyto: formData.email,
          _captcha: 'false',
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      const serverMsg = String(data.message || '');

      if (serverMsg.toLowerCase().includes('activation')) {
        setNeedsActivation(true);
        return;
      }

      if (!response.ok || (data.success !== 'true' && data.success !== true)) {
        throw new Error(serverMsg || 'Unable to send message right now.');
      }

      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#C9B47D', '#FFFFFF', '#DFC692'],
      });
    } catch (err) {
      setSubmitError(
        err.message || 'Could not send directly. Please try again or use your email app below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#050505] text-white py-24 sm:py-32 px-6 sm:px-12 overflow-hidden border-t border-white/5 select-none"
    >
      <div className="absolute inset-0 bg-vertical-lines opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Dimensional Section Header Centered Like About Me */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <DimensionalHeading
            tag="06 —— GET IN TOUCH"
            title="LET'S"
            highlight="CONNECT"
            subtitle="Have a project in mind, a question, or simply want to talk about AI, machine learning, and creative web development? I'd love to hear from you."
            align="center"
            theme="dark"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Channels & Contact Info Cards */}
          <div className="lg:col-span-6">
            <div className="mb-8">
              <span className="font-mono text-xs tracking-widest text-[#C9B47D] uppercase font-semibold">
                DIRECT CHANNELS
              </span>
              <h3 className="font-condensed text-2xl sm:text-3xl font-bold tracking-tight text-white mt-2">
                LET'S BUILD SOMETHING EXTRAORDINARY
              </h3>
            </div>

            {/* 3D Contact Cards Stack */}
            <div className="space-y-4 max-w-md">
              {/* Email Card */}
              <a
                href={`mailto:${contactEmail}`}
                className="block group"
                title={`Send email to ${contactEmail}`}
              >
                <Interactive3DCard
                  maxTilt={8}
                  perspective={750}
                  scale={1.03}
                  className="p-4 rounded-xl bg-[#0D0D0D] border border-white/10 hover:border-[#C9B47D]/60 hover:bg-[#121212] transition-colors cursor-pointer shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2" style={{ transformStyle: 'preserve-3d' }}>
                    <div className="flex items-center space-x-4 min-w-0" style={{ transformStyle: 'preserve-3d' }}>
                      <div
                        className="w-10 h-10 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-[#C9B47D] group-hover:scale-110 transition-transform"
                        style={{ transform: 'translateZ(24px)' }}
                      >
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0" style={{ transform: 'translateZ(18px)' }}>
                        <span className="block font-mono text-[10px] tracking-widest text-neutral-500 uppercase font-semibold">
                          EMAIL ME
                        </span>
                        <span className="block font-mono text-xs sm:text-sm text-neutral-200 group-hover:text-white transition-colors truncate">
                          {contactEmail}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title={copied ? 'Copied!' : 'Copy email address'}
                      aria-label="Copy email address"
                      className="shrink-0 text-neutral-400 hover:text-[#C9B47D] transition-colors p-2 rounded-lg hover:bg-white/5"
                      style={{ transform: 'translateZ(26px)' }}
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </Interactive3DCard>
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/mohamedameer19/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Interactive3DCard
                  maxTilt={8}
                  perspective={750}
                  scale={1.03}
                  className="p-4 rounded-xl bg-[#0D0D0D] border border-white/10 hover:border-[#C9B47D]/60 hover:bg-[#121212] transition-colors cursor-pointer shadow-lg"
                >
                  <div className="flex items-center justify-between" style={{ transformStyle: 'preserve-3d' }}>
                    <div className="flex items-center space-x-4" style={{ transformStyle: 'preserve-3d' }}>
                      <div
                        className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#C9B47D] group-hover:scale-110 transition-transform"
                        style={{ transform: 'translateZ(24px)' }}
                      >
                        <LinkedinIcon className="w-5 h-5" />
                      </div>
                      <div style={{ transform: 'translateZ(18px)' }}>
                        <span className="block font-mono text-[10px] tracking-widest text-neutral-500 uppercase font-semibold">
                          CONNECT
                        </span>
                        <span className="font-mono text-xs sm:text-sm text-neutral-200 group-hover:text-white transition-colors">
                          linkedin.com/in/mohamedameer19
                        </span>
                      </div>
                    </div>
                    <div
                      className="text-neutral-400 group-hover:text-[#C9B47D] group-hover:rotate-45 transition-all p-2 font-bold"
                      style={{ transform: 'translateZ(26px)' }}
                    >
                      ↗
                    </div>
                  </div>
                </Interactive3DCard>
              </a>

              {/* GitHub Card */}
              <a
                href="https://github.com/mohamedameer-19"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Interactive3DCard
                  maxTilt={8}
                  perspective={750}
                  scale={1.03}
                  className="p-4 rounded-xl bg-[#0D0D0D] border border-white/10 hover:border-[#C9B47D]/60 hover:bg-[#121212] transition-colors cursor-pointer shadow-lg"
                >
                  <div className="flex items-center justify-between" style={{ transformStyle: 'preserve-3d' }}>
                    <div className="flex items-center space-x-4" style={{ transformStyle: 'preserve-3d' }}>
                      <div
                        className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#C9B47D] group-hover:scale-110 transition-transform"
                        style={{ transform: 'translateZ(24px)' }}
                      >
                        <GithubIcon className="w-5 h-5" />
                      </div>
                      <div style={{ transform: 'translateZ(18px)' }}>
                        <span className="block font-mono text-[10px] tracking-widest text-neutral-500 uppercase font-semibold">
                          CODE REPOSITORIES
                        </span>
                        <span className="font-mono text-xs sm:text-sm text-neutral-200 group-hover:text-white transition-colors">
                          github.com/mohamedameer-19
                        </span>
                      </div>
                    </div>
                    <div
                      className="text-neutral-400 group-hover:text-[#C9B47D] group-hover:rotate-45 transition-all p-2 font-bold"
                      style={{ transform: 'translateZ(26px)' }}
                    >
                      ↗
                    </div>
                  </div>
                </Interactive3DCard>
              </a>

              {/* Location Card */}
              <Interactive3DCard
                maxTilt={6}
                perspective={750}
                scale={1.02}
                className="p-4 rounded-xl bg-[#0D0D0D] border border-white/5 shadow-md"
              >
                <div className="flex items-center space-x-4" style={{ transformStyle: 'preserve-3d' }}>
                  <div
                    className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-[#C9B47D]"
                    style={{ transform: 'translateZ(22px)' }}
                  >
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div style={{ transform: 'translateZ(16px)' }}>
                    <span className="block font-mono text-[10px] tracking-widest text-neutral-500 uppercase font-semibold">
                      BASED IN
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-neutral-300">
                      Tamil Nadu, India
                    </span>
                  </div>
                </div>
              </Interactive3DCard>
            </div>
          </div>

          {/* Right Column: 3D Dimensional Contact Form */}
          <div className="lg:col-span-6">
            <Interactive3DCard
              maxTilt={4}
              perspective={1200}
              scale={1.01}
              className="p-8 sm:p-10 rounded-3xl bg-[#0D0D0D] border border-white/10 shadow-2xl relative hover:border-[#C9B47D]/40"
            >
              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center" style={{ transform: 'translateZ(28px)' }}>
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 shadow-xl">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-condensed text-3xl font-bold tracking-tight text-white mb-2 uppercase">
                    Message Sent Successfully
                  </h3>
                  <p className="text-neutral-400 font-light text-sm max-w-sm mb-6">
                    Thank you for reaching out! I will review your message and get back to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:border-[#C9B47D] text-xs font-mono tracking-wider transition-colors"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" style={{ transformStyle: 'preserve-3d' }}>
                  <div style={{ transform: 'translateZ(16px)' }}>
                    <label className="block font-mono text-xs tracking-wider text-neutral-400 uppercase mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 focus:border-[#C9B47D] focus:ring-1 focus:ring-[#C9B47D] focus:bg-black/60 outline-none text-white text-sm font-sans transition-all placeholder:text-neutral-600"
                    />
                  </div>

                  <div style={{ transform: 'translateZ(18px)' }}>
                    <label className="block font-mono text-xs tracking-wider text-neutral-400 uppercase mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 focus:border-[#C9B47D] focus:ring-1 focus:ring-[#C9B47D] focus:bg-black/60 outline-none text-white text-sm font-sans transition-all placeholder:text-neutral-600"
                    />
                  </div>

                  <div style={{ transform: 'translateZ(20px)' }}>
                    <label className="block font-mono text-xs tracking-wider text-neutral-400 uppercase mb-2">
                      MESSAGE *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, idea, or inquiry..."
                      className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 focus:border-[#C9B47D] focus:ring-1 focus:ring-[#C9B47D] focus:bg-black/60 outline-none text-white text-sm font-sans transition-all placeholder:text-neutral-600 resize-none"
                    />
                  </div>

                  {needsActivation && (
                    <div
                      className="p-3.5 rounded-xl bg-[#C9B47D]/10 border border-[#C9B47D]/40 text-neutral-200 text-xs flex flex-col gap-2"
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      <div className="flex items-start space-x-2">
                        <Mail className="w-4 h-4 text-[#C9B47D] shrink-0 mt-0.5" />
                        <span>
                          One-time activation needed: open <strong>{contactEmail}</strong> (check Inbox or Spam) and click <strong>Activate Form</strong> in the email from FormSubmit. After that, every inquiry will arrive directly in your inbox.
                        </span>
                      </div>
                      <a
                        href={getMailtoUrl()}
                        className="inline-flex items-center space-x-1.5 text-[#C9B47D] hover:underline font-mono uppercase tracking-wider text-[11px] ml-6"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Or send right now via Email App</span>
                      </a>
                    </div>
                  )}

                  {submitError && (
                    <div
                      className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs flex flex-col gap-2"
                      style={{ transform: 'translateZ(24px)' }}
                    >
                      <div className="flex items-start space-x-2">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                      <a
                        href={getMailtoUrl()}
                        className="inline-flex items-center space-x-1.5 text-[#C9B47D] hover:underline font-mono uppercase tracking-wider text-[11px] ml-6"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App instead</span>
                      </a>
                    </div>
                  )}

                  <div style={{ transform: 'translateZ(30px)' }}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-[#C9B47D] text-black font-condensed tracking-wider font-bold text-base uppercase hover:bg-[#DFC692] hover:shadow-[0_10px_30px_rgba(201,180,125,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>SEND INQUIRY</span>
                          <Send className="w-4 h-4 stroke-[2.5]" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </Interactive3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
