import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Hero({ isLoaded = false }) {
  const heroRef = useRef(null);
  const creativeRef = useRef(null);
  const developerRef = useRef(null);
  const visualsRef = useRef(null);
  const filterRef = useRef(null);
  const dispMapRef = useRef(null);
  const letterRefs = useRef([]);
  const goldRefs = useRef([]);
  const outlineRefs = useRef([]);

  const [isCreativeHovered, setIsCreativeHovered] = useState(false);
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
    const dispMap = dispMapRef.current;
    const filter = filterRef.current;
    if (!hero || !creative) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion) return;

    // 3D Hero Parallax Mouse State
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // CREATIVE Directional Shake & 3D Spatial State
    let prevX = null;
    let velX = 0;
    let targetVelX = 0;
    let shakeOffset = 0;
    let currentSkew = 0;
    let currentTranslateX = 0;
    let currentZ = 0;
    let currentScale = 1;
    let dispScale = 0;
    let wavePhase = 0;
    let isOverCreative = false;

    // Per-letter magnetic cursor position (normalized 0..7 across letters) & click ripple
    let targetCharIndex = 3.5;
    let currentCharIndex = 3.5;
    let hoverIntensity = 0;
    let rippleEnergy = 0;
    let rippleOrigin = 3.5;
    let rippleRadius = 0;
    const charLift = new Array(8).fill(0);
    const charGold = new Array(8).fill(0);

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

    // CREATIVE Directional Shake & Magnetic Letter Focus
    const handleCreativeMouseEnter = (e) => {
      if (!canHover) return;
      isOverCreative = true;
      setIsCreativeHovered(true);
      prevX = e.clientX;
      targetVelX = 0;
      velX = 0;
      updateCharPointer(e.clientX);
    };

    const handleCreativeMouseMove = (e) => {
      if (!canHover) return;
      isOverCreative = true;
      updateCharPointer(e.clientX);
      const currentX = e.clientX;
      let dx = 0;

      if (prevX !== null) {
        dx = currentX - prevX;
      } else if (e.movementX !== undefined) {
        dx = e.movementX;
      }
      prevX = currentX;

      // Slow, luxurious momentum transfer
      if (Math.abs(dx) > 0.1) {
        targetVelX = Math.max(-26, Math.min(26, dx * 1.4));
      }
    };

    const handleCreativeMouseLeave = () => {
      isOverCreative = false;
      prevX = null;
      targetVelX = 0;
      setIsCreativeHovered(false);
    };

    const handleCreativeClick = (e) => {
      const rect = creative.getBoundingClientRect();
      if (rect.width > 0) {
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        rippleOrigin = ratio * 7;
      } else {
        rippleOrigin = 3.5;
      }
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
      time += 0.022; // Slow, graceful time progression

      // Smooth hero mouse interpolation for 3D parallax
      mouseX += (targetMouseX - mouseX) * 0.065;
      mouseY += (targetMouseY - mouseY) * 0.065;

      const rotX = mouseY * 4.8; // degrees
      const rotY = mouseX * 5.8; // degrees

      // Smooth creative velocity with soft viscous damping
      velX += (targetVelX - velX) * 0.08;
      targetVelX *= 0.94; // Slow decay for lingering momentum

      // Shake offset follows velocity smoothly
      shakeOffset += (velX * 0.9 - shakeOffset) * 0.095;

      // Smooth per-letter magnetic cursor & hover intensity
      currentCharIndex += (targetCharIndex - currentCharIndex) * 0.16;
      hoverIntensity += ((isOverCreative ? 1 : 0) - hoverIntensity) * 0.1;

      // Expand & decay click shockwave ripple across the 8 letters
      if (rippleEnergy > 0.005) {
        rippleRadius += 0.24;
        rippleEnergy *= 0.945;
      } else {
        rippleEnergy = 0;
      }

      // Smooth Z elevation and scale on hover for tactile 3D depth
      const targetZ = isOverCreative ? 46 : 0;
      const targetScale = isOverCreative ? 1.025 : 1.0;
      currentZ += (targetZ - currentZ) * 0.08;
      currentScale += (targetScale - currentScale) * 0.08;

      if (isOverCreative) {
        // Slow, attractive undulating liquid wave (slow 4.2 rad/s frequency)
        const slowOscillation = Math.sin(time * 4.2) * (Math.abs(shakeOffset) * 0.38 + 3.2);

        // Directional shake: moves in direction of cursor with slow wave
        currentTranslateX = Math.max(-28, Math.min(28, shakeOffset + slowOscillation * (velX < 0 ? -1 : 1)));

        // Elegant directional 3D tilt & gentle sway
        const slowSway = Math.sin(time * 2.8) * 1.1;
        const directionalSkew = Math.max(-6.5, Math.min(6.5, velX * 0.24));
        currentSkew = directionalSkew + slowSway;

        // Wave phase propagation (slow liquid ripple)
        wavePhase += (velX < 0 ? -0.04 : velX > 0 ? 0.04 : 0.018);

        // Smooth displacement scale (10 to 18) so letter silhouettes stay crisp
        const targetDisp = Math.min(18, 10 + Math.abs(velX) * 0.35);
        dispScale += (targetDisp - dispScale) * 0.1;
      } else {
        shakeOffset *= 0.91;
        currentSkew *= 0.91;
        currentTranslateX = shakeOffset;
        dispScale *= 0.88;
      }

      // Apply 3D Transform to CREATIVE with perspective, Z-elevation, tilt, and slow shake
      const posX = (currentTranslateX + mouseX * 10).toFixed(2);
      const posY = (-mouseY * 8).toFixed(2);
      const posZ = currentZ.toFixed(1);
      const rX = (rotX * 0.6).toFixed(2);
      const rY = (rotY * 0.6).toFixed(2);
      const sX = currentSkew.toFixed(2);
      const scaleStr = currentScale.toFixed(3);

      creative.style.transform = `perspective(1100px) rotateX(${rX}deg) rotateY(${rY}deg) translate3d(${posX}px, ${posY}px, ${posZ}px) skewX(${sX}deg) scale3d(${scaleStr}, ${scaleStr}, 1)`;

      // Update individual letters: magnetic 3D rise + click ripple + champagne gold sheen
      // Also runs a subtle periodic light sweep across letters at rest
      const ambientSweepPos = ((time * 1.15) % 14) - 3;

      for (let i = 0; i < 8; i++) {
        const letterEl = letterRefs.current[i];
        const goldEl = goldRefs.current[i];
        const outlineEl = outlineRefs.current[i];
        if (!letterEl) continue;

        const distFromCursor = i - currentCharIndex;
        const gaussian = Math.exp(-(distFromCursor * distFromCursor) / 1.45);
        const magneticWeight = gaussian * hoverIntensity;

        // Click shockwave ring
        const distFromRipple = Math.abs(i - rippleOrigin);
        const waveRing = Math.exp(-Math.pow(distFromRipple - rippleRadius, 2) / 1.1);
        const shockBoost = waveRing * rippleEnergy;

        // Subtle periodic sheen when idle
        const sweepDist = i - ambientSweepPos;
        const ambientShimmer = Math.exp(-(sweepDist * sweepDist) / 1.8) * 0.24 * (1 - hoverIntensity * 0.7);

        // Harmonic subtle float per letter when hovered
        const harmonicFloat = Math.sin(time * 3.4 + i * 0.65) * 3.5 * hoverIntensity;

        const targetLift = magneticWeight * 16 + shockBoost * 24 + harmonicFloat;
        charLift[i] += (targetLift - charLift[i]) * 0.18;

        const targetGold = Math.min(0.95, magneticWeight * 0.9 + shockBoost * 0.95 + ambientShimmer);
        charGold[i] += (targetGold - charGold[i]) * 0.16;

        const liftY = (-charLift[i]).toFixed(2);
        const liftZ = (charLift[i] * 1.8).toFixed(1);
        const charRotY = (Math.max(-14, Math.min(14, distFromCursor * -5.5)) * hoverIntensity).toFixed(2);
        const charRotX = (magneticWeight * 7 + shockBoost * 10).toFixed(2);
        const charScale = (1 + magneticWeight * 0.055 + shockBoost * 0.08).toFixed(3);

        letterEl.style.transform = `translate3d(0, ${liftY}px, ${liftZ}px) rotateX(${charRotX}deg) rotateY(${charRotY}deg) scale3d(${charScale}, ${charScale}, 1)`;

        if (goldEl) {
          goldEl.style.opacity = charGold[i].toFixed(3);
        }

        if (outlineEl) {
          const depthFactor = Math.min(1, (magneticWeight + shockBoost) * 1.15);
          const outX = (-4 * depthFactor - distFromCursor * 1.2 * hoverIntensity).toFixed(2);
          const outY = (7 * depthFactor).toFixed(2);
          outlineEl.style.opacity = (depthFactor * 0.85).toFixed(3);
          outlineEl.style.transform = `translate3d(${outX}px, ${outY}px, -12px)`;
        }
      }

      // Attractive 3D Spatial Depth Shadow reacting dynamically to mouse angle and elevation
      const shadowFactor = currentZ / 46;
      const shadowX = (-mouseX * 16 - currentTranslateX * 0.3).toFixed(1);
      const shadowY = (mouseY * 12 + 14 + shadowFactor * 12).toFixed(1);
      const shadowBlur = (24 + shadowFactor * 18 + Math.abs(mouseX) * 8).toFixed(1);
      const shadowAlpha = (0.12 + shadowFactor * 0.12).toFixed(2);
      const ambientAlpha = (0.05 + shadowFactor * 0.05).toFixed(2);

      creative.style.textShadow = `
        ${shadowX}px ${shadowY}px ${shadowBlur}px rgba(10, 10, 10, ${shadowAlpha}),
        ${(shadowX * 0.4).toFixed(1)}px ${(shadowY * 0.4).toFixed(1)}px 10px rgba(10, 10, 10, ${ambientAlpha}),
        0 1px 3px rgba(0, 0, 0, 0.06)
      `;

      // Update SVG Liquid Distortion filter
      if (dispMap) {
        if (dispScale > 0.3) {
          dispMap.setAttribute('scale', dispScale.toFixed(1));
        } else {
          dispMap.setAttribute('scale', '0');
        }
      }
      if (filter && isOverCreative) {
        const freqX = (0.012 + Math.abs(velX) * 0.0002).toFixed(4);
        const freqY = (0.048 + Math.sin(wavePhase) * 0.009).toFixed(4);
        filter.setAttribute('baseFrequency', `${freqX} ${freqY}`);
      }

      // 3D Perspective Tilt on DEVELOPER with depth shadow (Mid layer - matching Video 00:15 - 00:23)
      if (developer) {
        const devShadowX = (-mouseX * 8).toFixed(1);
        const devShadowY = (mouseY * 6 + 8).toFixed(1);
        developer.style.textShadow = `${devShadowX}px ${devShadowY}px 18px rgba(10, 10, 10, 0.09)`;
        developer.style.transform = `perspective(900px) rotateX(${(rotX * 0.65).toFixed(2)}deg) rotateY(${(rotY * 0.65).toFixed(2)}deg) translate3d(${(mouseX * 11).toFixed(2)}px, ${(-mouseY * 9).toFixed(2)}px, 20px)`;
      }

      // 3D Perspective Tilt on VISUALS • CODE • EXPERIENCE (Layer - matching Video 00:15 - 00:23)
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
      {/* SVG Liquid Distortion Filter for the directional shake effect */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="heroLiquidWave" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              ref={filterRef}
              type="fractalNoise"
              baseFrequency="0.012 0.048"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              ref={dispMapRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Main Centerpieces (Matching Video 00:15 - 00:29 & Image media_1793441417229.png) */}
      <div className="flex-1 flex flex-col items-center justify-center my-auto w-full max-w-7xl mx-auto text-center relative z-10" style={{ transformStyle: 'preserve-3d' }}>
        {/* Massive CREATIVE with slow attractive 3D directional wave (Individual letter vertical rise wave matching Video 00:14 - 00:16) */}
        <div
          ref={creativeRef}
          className="w-full cursor-pointer select-none"
          style={{
            filter: isCreativeHovered ? 'url(#heroLiquidWave)' : 'none',
            willChange: 'transform, filter',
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
                      WebkitTextStroke: '1.5px rgba(158, 139, 87, 0.85)',
                      opacity: 0,
                      willChange: 'transform, opacity',
                    }}
                  >
                    {char}
                  </span>

                  {/* Base Obsidian Ink Character */}
                  <span className="relative z-10 inline-block">{char}</span>

                  {/* Liquid Champagne Gold Specular Sheen Overlay */}
                  <span
                    ref={(el) => {
                      goldRefs.current[index] = el;
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 z-20 pointer-events-none select-none text-gold-gradient"
                    style={{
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
