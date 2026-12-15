import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Hero({ isLoaded = false }) {
  const heroRef = useRef(null);
  const creativeRef = useRef(null);
  const developerRef = useRef(null);
  const visualsRef = useRef(null);
  const glowRef = useRef(null);
  const letterRefs = useRef([]);
  const baseRefs = useRef([]);
  const goldRefs = useRef([]);
  const outlineRefs = useRef([]);

  const [hasEntered, setHasEntered] = useState(false);

  const creativeChars = ['C', 'R', 'E', 'A', 'T', 'I', 'V', 'E'];

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setHasEntered(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  // Safety fallback if tested in isolation
  useEffect(() => {
    const fallback = setTimeout(() => {
      setHasEntered(true);
    }, 4500);
    return () => clearTimeout(fallback);
  }, []);

  // 3D Perspective Depth + Magnetic Per-Letter Wave, Specular Gold Sheen & Click Ripple
  useEffect(() => {
    const hero = heroRef.current;
    const creative = creativeRef.current;
    const developer = developerRef.current;
    const visuals = visualsRef.current;
    const glow = glowRef.current;
    if (!hero || !creative) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion) return;

    // 3D Hero Parallax Mouse State
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // CREATIVE 3D Spatial & Magnetic Letter State
    let currentZ = 0;
    let currentScale = 1;
    let isOverCreative = false;

    // Per-letter magnetic cursor position (normalized 0..7 across letters) & click ripple
    let targetCharIndex = 3.5;
    let currentCharIndex = 3.5;
    let hoverIntensity = 0;
    let rippleEnergy = 0;
    let rippleOrigin = 3.5;
    let rippleRadius = 0;
    let paletteIndex = 0;
    const charLift = new Array(8).fill(0);
    const charGold = new Array(8).fill(0);

    // Curated Mid-Gold + Royal Burgundy Luxury Accent Palettes (Default: Royal Burgundy)
    const palettes = [
      {
        gradient: 'linear-gradient(135deg, #D4C3A3 0%, #C9B47D 35%, #881337 72%, #4C0519 100%)',
        stroke: '1.5px rgba(136, 19, 55, 0.72)',
        glow: 'radial-gradient(circle, rgba(201, 180, 125, 0.45) 0%, rgba(136, 19, 55, 0.22) 48%, transparent 75%)',
      },
      {
        gradient: 'linear-gradient(135deg, #D4C3A3 0%, #C9B47D 38%, #0F766E 74%, #064E3B 100%)',
        stroke: '1.5px rgba(15, 118, 110, 0.72)',
        glow: 'radial-gradient(circle, rgba(201, 180, 125, 0.45) 0%, rgba(15, 118, 110, 0.22) 48%, transparent 75%)',
      },
      {
        gradient: 'linear-gradient(135deg, #D4C3A3 0%, #C9B47D 38%, #2563EB 74%, #1E3A8A 100%)',
        stroke: '1.5px rgba(30, 58, 138, 0.72)',
        glow: 'radial-gradient(circle, rgba(201, 180, 125, 0.45) 0%, rgba(37, 99, 235, 0.22) 48%, transparent 75%)',
      },
    ];

    const applyPalette = (idx) => {
      const p = palettes[idx];
      if (glow) glow.style.background = p.glow;
      for (let i = 0; i < 8; i++) {
        if (goldRefs.current[i]) {
          goldRefs.current[i].style.backgroundImage = p.gradient;
        }
        if (outlineRefs.current[i]) {
          outlineRefs.current[i].style.webkitTextStroke = p.stroke;
        }
      }
    };
    applyPalette(0);

    // Page-wide 3D Tilt tracking
    const handleHeroMouseMove = (e) => {
      if (!canHover) return;
      const rect = hero.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouseX = Math.max(-1, Math.min(1, normX));
      targetMouseY = Math.max(-1, Math.min(1, normY));
    };

    const updateCharPointer = (clientX) => {
      const rect = creative.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      targetCharIndex = ratio * 7;
    };

    const handleCreativeMouseEnter = (e) => {
      if (!canHover) return;
      isOverCreative = true;
      updateCharPointer(e.clientX);
    };

    const handleCreativeMouseMove = (e) => {
      if (!canHover) return;
      isOverCreative = true;
      updateCharPointer(e.clientX);
    };

    const handleCreativeMouseLeave = () => {
      isOverCreative = false;
    };

    const handleCreativeClick = (e) => {
      const rect = creative.getBoundingClientRect();
      if (rect.width > 0) {
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        rippleOrigin = ratio * 7;
      } else {
        rippleOrigin = 3.5;
      }
      paletteIndex = (paletteIndex + 1) % palettes.length;
      applyPalette(paletteIndex);
      rippleEnergy = 1;
      rippleRadius = 0;
    };

    hero.addEventListener('mousemove', handleHeroMouseMove, { passive: true });
    creative.addEventListener('mouseenter', handleCreativeMouseEnter);
    creative.addEventListener('mousemove', handleCreativeMouseMove, { passive: true });
    creative.addEventListener('mouseleave', handleCreativeMouseLeave);
    creative.addEventListener('click', handleCreativeClick);

    let animId;
    let time = 0;

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      time += 0.022;

      // Smooth hero mouse interpolation for 3D parallax
      mouseX += (targetMouseX - mouseX) * 0.07;
      mouseY += (targetMouseY - mouseY) * 0.07;

      const rotX = mouseY * 5.2;
      const rotY = mouseX * 6.4;

      // Smooth per-letter magnetic cursor & hover intensity
      currentCharIndex += (targetCharIndex - currentCharIndex) * 0.16;
      hoverIntensity += ((isOverCreative ? 1 : 0) - hoverIntensity) * 0.1;

      // Expand & decay click shockwave ripple across the 8 letters
      if (rippleEnergy > 0.005) {
        rippleRadius += 0.25;
        rippleEnergy *= 0.945;
      } else {
        rippleEnergy = 0;
      }

      // Smooth Z elevation and scale on hover
      const targetZ = isOverCreative ? 38 : 0;
      const targetScale = isOverCreative ? 1.02 : 1.0;
      currentZ += (targetZ - currentZ) * 0.09;
      currentScale += (targetScale - currentScale) * 0.09;

      // Clean 3D Perspective Transform on CREATIVE (zero jerky skew/warp)
      const posX = (mouseX * 12).toFixed(2);
      const posY = (-mouseY * 9).toFixed(2);
      const posZ = currentZ.toFixed(1);
      const rX = (rotX * 0.6).toFixed(2);
      const rY = (rotY * 0.6).toFixed(2);
      const scaleStr = currentScale.toFixed(3);

      creative.style.transform = `perspective(1100px) rotateX(${rX}deg) rotateY(${rY}deg) translate3d(${posX}px, ${posY}px, ${posZ}px) scale3d(${scaleStr}, ${scaleStr}, 1)`;

      // Ambient warm Champagne Gold spotlight halo tracking the cursor behind CREATIVE
      if (glow) {
        const glowPercentX = -50 + ((currentCharIndex / 7) - 0.5) * 65;
        const glowOffsetY = (-mouseY * 14).toFixed(1);
        glow.style.transform = `translate3d(${glowPercentX.toFixed(2)}%, calc(-50% + ${glowOffsetY}px), -20px) scale(${(0.95 + hoverIntensity * 0.25 + rippleEnergy * 0.2).toFixed(3)})`;
        glow.style.opacity = (0.32 + hoverIntensity * 0.48 + rippleEnergy * 0.2).toFixed(3);
      }

      // Update individual letters: idle breathing wave + ambient gold sweep + hover magnetic lift + click ripple
      const ambientSweepPos = ((time * 1.4) % 13) - 2.5;

      for (let i = 0; i < 8; i++) {
        const letterEl = letterRefs.current[i];
        const baseEl = baseRefs.current[i];
        const goldEl = goldRefs.current[i];
        const outlineEl = outlineRefs.current[i];
        if (!letterEl) continue;

        const distFromCursor = i - currentCharIndex;
        const gaussian = Math.exp(-(distFromCursor * distFromCursor) / 1.45);
        const magneticWeight = Math.min(1, gaussian * 1.25) * hoverIntensity;

        // Click shockwave ring
        const distFromRipple = Math.abs(i - rippleOrigin);
        const waveRing = Math.exp(-Math.pow(distFromRipple - rippleRadius, 2) / 1.1);
        const shockBoost = Math.min(1, waveRing * 1.25 * rippleEnergy);

        // Continuous subtle breathing wave + full mid-gold shimmer across each letter
        const idleBreath = Math.sin(time * 2.0 + i * 0.6) * 4.5 * (1 - hoverIntensity * 0.4);
        const sweepDist = i - ambientSweepPos;
        const ambientShimmer = Math.exp(-(sweepDist * sweepDist) / 1.35) * (1 - hoverIntensity * 0.5);

        const targetLift = idleBreath + magneticWeight * 18 + shockBoost * 26;
        charLift[i] += (targetLift - charLift[i]) * 0.16;

        const targetGold = Math.min(1, Math.max(magneticWeight, shockBoost, ambientShimmer));
        charGold[i] += (targetGold - charGold[i]) * 0.2;
        const goldAmt = charGold[i] > 0.96 ? 1 : charGold[i] < 0.02 ? 0 : charGold[i];

        const liftY = (-charLift[i]).toFixed(2);
        const liftZ = (Math.max(0, charLift[i]) * 1.8).toFixed(1);
        const charRotY = (Math.max(-14, Math.min(14, distFromCursor * -5.5)) * hoverIntensity).toFixed(2);
        const charRotX = (magneticWeight * 8 + shockBoost * 11).toFixed(2);
        const charScale = (1 + magneticWeight * 0.065 + shockBoost * 0.09).toFixed(3);

        letterEl.style.transform = `translate3d(0, ${liftY}px, ${liftZ}px) rotateX(${charRotX}deg) rotateY(${charRotY}deg) scale3d(${charScale}, ${charScale}, 1)`;

        if (baseEl) {
          baseEl.style.opacity = (1 - goldAmt).toFixed(3);
        }

        if (goldEl) {
          goldEl.style.opacity = goldAmt.toFixed(3);
        }

        if (outlineEl) {
          const depthFactor = Math.min(1, 0.25 + Math.max(magneticWeight, shockBoost, ambientShimmer * 0.7));
          const outX = (-3.5 * depthFactor - distFromCursor * 1.1 * hoverIntensity).toFixed(2);
          const outY = (6.5 * depthFactor).toFixed(2);
          outlineEl.style.opacity = (depthFactor * 0.85).toFixed(3);
          outlineEl.style.transform = `translate3d(${outX}px, ${outY}px, -12px)`;
        }
      }

      // Dynamic 3D Spatial Depth Shadow
      const shadowFactor = currentZ / 38;
      const shadowX = (-mouseX * 14).toFixed(1);
      const shadowY = (mouseY * 10 + 14 + shadowFactor * 10).toFixed(1);
      const shadowBlur = (24 + shadowFactor * 14 + Math.abs(mouseX) * 6).toFixed(1);
      const shadowAlpha = (0.12 + shadowFactor * 0.1).toFixed(2);
      const ambientAlpha = (0.05 + shadowFactor * 0.04).toFixed(2);

      creative.style.textShadow = `
        ${shadowX}px ${shadowY}px ${shadowBlur}px rgba(10, 10, 10, ${shadowAlpha}),
        ${(shadowX * 0.4).toFixed(1)}px ${(shadowY * 0.4).toFixed(1)}px 10px rgba(10, 10, 10, ${ambientAlpha}),
        0 1px 3px rgba(0, 0, 0, 0.06)
      `;

      // 3D Perspective Tilt on DEVELOPER with depth shadow
      if (developer) {
        const devShadowX = (-mouseX * 8).toFixed(1);
        const devShadowY = (mouseY * 6 + 8).toFixed(1);
        developer.style.textShadow = `${devShadowX}px ${devShadowY}px 18px rgba(10, 10, 10, 0.09)`;
        developer.style.transform = `perspective(900px) rotateX(${(rotX * 0.65).toFixed(2)}deg) rotateY(${(rotY * 0.65).toFixed(2)}deg) translate3d(${(mouseX * 11).toFixed(2)}px, ${(-mouseY * 9).toFixed(2)}px, 20px)`;
      }

      // 3D Perspective Tilt on VISUALS • CODE • EXPERIENCE
      if (visuals) {
        visuals.style.transform = `perspective(900px) rotateX(${(rotX * 0.45).toFixed(2)}deg) rotateY(${(rotY * 0.45).toFixed(2)}deg) translate3d(${(mouseX * 7).toFixed(2)}px, ${(-mouseY * 5).toFixed(2)}px, 12px)`;
      }
    };

    renderLoop();

    return () => {
      hero.removeEventListener('mousemove', handleHeroMouseMove);
      creative.removeEventListener('mouseenter', handleCreativeMouseEnter);
      creative.removeEventListener('mousemove', handleCreativeMouseMove);
      creative.removeEventListener('mouseleave', handleCreativeMouseLeave);
      creative.removeEventListener('click', handleCreativeClick);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleScrollDown = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-h-screen bg-[#F3E9DF] text-neutral-900 flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 px-6 sm:px-12 select-none overflow-hidden"
      style={{
        perspective: '1200px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Main Centerpieces */}
      <div className="flex-1 flex flex-col items-center justify-center my-auto w-full max-w-7xl mx-auto text-center relative z-10" style={{ transformStyle: 'preserve-3d' }}>
        {/* Warm Champagne Gold Ambient Spotlight Behind CREATIVE */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 w-[55vw] max-w-[680px] h-[24vw] max-h-[280px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(201, 180, 125, 0.42) 0%, rgba(223, 198, 146, 0.16) 45%, transparent 75%)',
            transform: 'translate3d(-50%, -50%, -20px)',
            opacity: 0.32,
            willChange: 'transform, opacity',
          }}
        />

        {/* Massive CREATIVE with 3D magnetic wave, Champagne Gold sheen, and click ripple */}
        <div
          ref={creativeRef}
          className="w-full cursor-pointer select-none"
          style={{
            willChange: 'transform',
            transformStyle: 'preserve-3d',
            textShadow: '0 12px 28px rgba(10, 10, 10, 0.12)',
          }}
        >
          <h1
            className="font-condensed text-[22vw] sm:text-[20vw] leading-[0.78] font-black tracking-[-0.04em] text-[#0A0A0A] uppercase select-none w-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {creativeChars.map((char, index) => (
              <span
                key={index}
                className="inline-block"
                style={{
                  transformOrigin: 'bottom',
                  transform: hasEntered ? 'scaleY(1)' : 'scaleY(0)',
                  opacity: hasEntered ? 1 : 0,
                  transition: `transform 700ms cubic-bezier(0.23, 1, 0.32, 1) ${index * 80}ms, opacity 400ms ease-out ${index * 80}ms`,
                  willChange: 'transform, opacity',
                  transformStyle: 'preserve-3d',
                }}
              >
                <span
                  ref={(el) => {
                    letterRefs.current[index] = el;
                  }}
                  className="relative inline-block"
                  style={{
                    willChange: 'transform',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Champagne Gold 3D Wireframe Depth Silhouette */}
                  <span
                    ref={(el) => {
                      outlineRefs.current[index] = el;
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none select-none"
                    style={{
                      color: 'transparent',
                      WebkitTextStroke: '1.5px rgba(136, 19, 55, 0.72)',
                      textShadow: 'none',
                      opacity: 0,
                      willChange: 'transform, opacity',
                    }}
                  >
                    {char}
                  </span>

                  {/* Base Obsidian Ink Character */}
                  <span
                    ref={(el) => {
                      baseRefs.current[index] = el;
                    }}
                    className="relative z-10 inline-block"
                    style={{
                      opacity: 1,
                      willChange: 'opacity',
                    }}
                  >
                    {char}
                  </span>

                  {/* Full-Letter Dual-Tone Mid-Gold & Royal Burgundy Overlay */}
                  <span
                    ref={(el) => {
                      goldRefs.current[index] = el;
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 z-20 pointer-events-none select-none"
                    style={{
                      backgroundImage: 'linear-gradient(135deg, #D4C3A3 0%, #C9B47D 35%, #881337 72%, #4C0519 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      textShadow: 'none',
                      opacity: 0,
                      willChange: 'opacity',
                    }}
                  >
                    {char}
                  </span>
                </span>
              </span>
            ))}
          </h1>
        </div>

        {/* DEVELOPER in 3D without the dot (Rising smoothly right after CREATIVE wave - Video 00:15) */}
        <div
          ref={developerRef}
          className="flex items-center justify-center mt-2 sm:mt-3"
          style={{
            willChange: 'transform',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            style={{
              transformOrigin: 'bottom',
              transform: hasEntered ? 'translateY(0) scaleY(1)' : 'translateY(35px) scaleY(0)',
              opacity: hasEntered ? 1 : 0,
              transition: 'transform 800ms cubic-bezier(0.16, 1, 0.3, 1) 700ms, opacity 500ms ease-out 700ms',
              willChange: 'transform, opacity',
            }}
          >
            <h2 className="font-condensed text-[9.5vw] sm:text-[8.5vw] leading-[0.85] font-black tracking-[-0.02em] text-[#0A0A0A] uppercase">
              DEVELOPER
            </h2>
          </div>
        </div>

        {/* Supporting labels in 3D (VISUALS • CODE • EXPERIENCE) */}
        <div
          style={{
            transform: hasEntered ? 'translateY(0)' : 'translateY(25px)',
            opacity: hasEntered ? 1 : 0,
            transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1) 850ms, opacity 600ms ease-out 850ms',
            willChange: 'transform, opacity',
          }}
        >
          <div
            ref={visualsRef}
            className="flex items-center justify-center space-x-3 sm:space-x-6 mt-6 sm:mt-8 font-condensed tracking-[0.28em] text-xs sm:text-sm text-neutral-800 uppercase"
            style={{
              willChange: 'transform',
              transformStyle: 'preserve-3d',
            }}
          >
            <span>VISUALS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A]" />
            <span>CODE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A]" />
            <span>EXPERIENCE</span>
          </div>
        </div>

        {/* SCROLL TO EXPLORE centered directly underneath supporting labels (Exact layout from Image media_1793441417229.png) */}
        <div
          onClick={handleScrollDown}
          className="cursor-pointer flex flex-col items-center group mt-7 sm:mt-9"
          style={{
            transform: hasEntered ? 'translateY(0)' : 'translateY(25px)',
            opacity: hasEntered ? 1 : 0,
            transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1) 950ms, opacity 600ms ease-out 950ms',
            willChange: 'transform, opacity',
          }}
        >
          <span className="font-condensed text-[11px] sm:text-xs tracking-[0.28em] text-neutral-700 uppercase mb-2 group-hover:text-black transition-colors font-medium">
            SCROLL TO EXPLORE
          </span>
          <div className="w-3.5 h-7 sm:w-4 sm:h-8 rounded-full border-[1.5px] border-neutral-800/70 flex items-start justify-center p-1">
            <span className="w-1 h-2 rounded-full bg-neutral-900 animate-scroll-bob" />
          </div>
        </div>
      </div>

      {/* Hero Bottom Row: Copyright Left, Stamp Right (Exact layout from Image media_1793441417229.png) */}
      <div
        className="w-full flex items-end justify-between pt-4 relative z-10"
        style={{
          transform: hasEntered ? 'translateY(0)' : 'translateY(20px)',
          opacity: hasEntered ? 1 : 0,
          transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1) 1050ms, opacity 600ms ease-out 1050ms',
          willChange: 'transform, opacity',
        }}
      >
        {/* Bottom Left: ©2026 ameer (Handwritten signature logo) */}
        <div className="text-left flex items-baseline space-x-2">
          <span className="font-condensed text-xs sm:text-sm tracking-widest text-neutral-700">
            ©2026
          </span>
          <span className="font-signature text-2xl sm:text-3xl text-[#0A0A0A] font-bold">
            ameer
          </span>
        </div>

        {/* Bottom Right: Clean Circular Action Button */}
        <div className="flex flex-col items-end">
          <a
            href="#contact"
            className="group relative flex items-center justify-center cursor-pointer"
            title="Get In Touch"
            aria-label="Get In Touch"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-neutral-900/40 bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0A0A0A] group-hover:border-[#0A0A0A] group-hover:shadow-[0_10px_25px_rgba(10,10,10,0.15)]">
              <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2] text-neutral-900 group-hover:text-[#F3E9DF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
