import React, { useRef, useEffect } from 'react';

/**
 * 3D Dimensional Section Heading
 * Features deeply sculpted 10-layer physical isometric extrusion, multi-plane depth,
 * and interactive 3D perspective tilt on cursor hover.
 */
export default function DimensionalHeading({
  tag,
  title,
  highlight,
  subtitle,
  align = 'center', // 'center' | 'left'
  theme = 'dark', // 'dark' | 'light'
  className = '',
}) {
  const headingRef = useRef(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    if (isTouch) return;

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let animId = null;
    let isOver = false;

    const onMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotX = -normY * 10; // Max 10 deg tilt
      targetRotY = normX * 14; // Max 14 deg tilt
    };

    const onMouseEnter = () => {
      isOver = true;
      if (!animId) loop();
    };

    const onMouseLeave = () => {
      isOver = false;
      targetRotX = 0;
      targetRotY = 0;
    };

    const loop = () => {
      currentRotX += (targetRotX - currentRotX) * 0.12;
      currentRotY += (targetRotY - currentRotY) * 0.12;

      el.style.transform = `perspective(900px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translateZ(${isOver ? 24 : 0}px)`;

      if (!isOver && Math.abs(currentRotX) < 0.05 && Math.abs(currentRotY) < 0.05) {
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        animId = null;
        return;
      }
      animId = requestAnimationFrame(loop);
    };

    el.addEventListener('mousemove', onMouseMove, { passive: true });
    el.addEventListener('mouseenter', onMouseEnter);
    el.addEventListener('mouseleave', onMouseLeave);

    return () => {
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('mouseenter', onMouseEnter);
      el.removeEventListener('mouseleave', onMouseLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const isDark = theme === 'dark';

  // Deep Sculpted 10-Layer 3D Physical Extrusion Shadows
  const goldExtrudedShadow = isDark
    ? [
        '0 1px 0 #D4C3A3',
        '0 2px 0 #C9B47D',
        '0 3px 0 #BBA46E',
        '0 4px 0 #AD955F',
        '0 5px 0 #9F8550',
        '0 6px 0 #917641',
        '0 7px 0 #836732',
        '0 8px 0 #755723',
        '0 9px 0 #674814',
        '0 10px 0 #593905',
        '0 11px 2px rgba(0, 0, 0, 0.45)',
        '0 14px 10px rgba(0, 0, 0, 0.65)',
        '0 22px 28px rgba(0, 0, 0, 0.85)',
        '0 32px 55px rgba(0, 0, 0, 0.95)',
      ].join(', ')
    : [
        '0 1px 0 #DDD5CB',
        '0 2px 0 #D0C6B9',
        '0 3px 0 #C4BAAF',
        '0 4px 0 #B7ABA0',
        '0 5px 0 #AA9C91',
        '0 6px 0 #9E8E82',
        '0 7px 0 #918074',
        '0 8px 0 #857265',
        '0 9px 2px rgba(10, 10, 10, 0.15)',
        '0 14px 15px rgba(10, 10, 10, 0.2)',
      ].join(', ');

  const highlightExtrudedShadow = isDark
    ? [
        '0 1px 0 #FFFFFF',
        '0 2px 0 #EBEBEB',
        '0 3px 0 #D6D6D6',
        '0 4px 0 #C0C0C0',
        '0 5px 0 #ABABAB',
        '0 6px 0 #949494',
        '0 7px 0 #7D7D7D',
        '0 8px 0 #666666',
        '0 9px 0 #4F4F4F',
        '0 10px 0 #383838',
        '0 11px 2px rgba(0, 0, 0, 0.45)',
        '0 14px 10px rgba(0, 0, 0, 0.65)',
        '0 22px 28px rgba(0, 0, 0, 0.85)',
        '0 32px 55px rgba(0, 0, 0, 0.95)',
      ].join(', ')
    : goldExtrudedShadow;

  return (
    <div
      ref={headingRef}
      className={`select-none cursor-default ${
        align === 'center' ? 'flex flex-col items-center text-center' : 'flex flex-col items-start text-left'
      } ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Top Tag with 3D Float */}
      {tag && (
        <span
          className="font-mono text-xs sm:text-sm tracking-[0.3em] text-[#C9B47D] uppercase mb-3 inline-block font-semibold"
          style={{
            transform: 'translateZ(18px)',
            textShadow: '0 2px 8px rgba(201, 180, 125, 0.3)',
          }}
        >
          {tag}
        </span>
      )}

      {/* Main 3D Solid Extruded Title */}
      <h2
        className={`font-condensed text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase leading-[0.92] ${
          isDark ? 'text-[#C9B47D]' : 'text-neutral-900'
        }`}
        style={{
          transform: 'translateZ(36px)',
          transformStyle: 'preserve-3d',
          textShadow: goldExtrudedShadow,
        }}
      >
        {title}
        {highlight && (
          <span
            className="text-[#C9B47D] ml-3 sm:ml-4 inline-block"
            style={{
              textShadow: goldExtrudedShadow,
            }}
          >
            {highlight}
          </span>
        )}
      </h2>

      {/* Optional Subtitle with 3D Depth */}
      {subtitle && (
        <p
          className="text-neutral-300 font-light text-sm sm:text-base mt-4 max-w-xl leading-relaxed"
          style={{
            transform: 'translateZ(20px)',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.7)',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
