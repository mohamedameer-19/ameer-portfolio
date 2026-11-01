import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const trailerRef = useRef(null);
  const badgeTextRef = useRef(null);

  useEffect(() => {
    // Disable completely on touch devices / reduced motion for native mobile speed
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const trailer = trailerRef.current;
    const badgeText = badgeTextRef.current;
    if (!dot || !trailer) return;

    let mouseX = -100;
    let mouseY = -100;
    let trailerX = -100;
    let trailerY = -100;
    let isVisible = false;
    let currentMode = 'default'; // 'default' | 'hover' | 'view'

    // Immediate tracking on mousemove with zero delay
    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dot.style.opacity = '1';
        trailer.style.opacity = '1';
        trailerX = mouseX;
        trailerY = mouseY;
      }

      // Pinpoint inner dot positioned instantly
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      // Check hovered element
      const target = e.target;
      const isProject = target.closest('[data-cursor="view"]');
      const isHoverable = target.closest('a, button, [role="button"], input, textarea, [data-cursor="hover"], .cursor-pointer');

      if (isProject && currentMode !== 'view') {
        currentMode = 'view';
        dot.style.opacity = '0';
        trailer.style.width = '80px';
        trailer.style.height = '80px';
        trailer.style.backgroundColor = '#C9B47D';
        trailer.style.borderColor = '#C9B47D';
        trailer.style.boxShadow = '0 12px 35px rgba(201, 180, 125, 0.4)';
        if (badgeText) badgeText.style.display = 'block';
      } else if (!isProject && isHoverable && currentMode !== 'hover') {
        currentMode = 'hover';
        dot.style.opacity = '1';
        trailer.style.width = '48px';
        trailer.style.height = '48px';
        trailer.style.backgroundColor = 'rgba(201, 180, 125, 0.12)';
        trailer.style.borderColor = '#C9B47D';
        trailer.style.boxShadow = '0 0 20px rgba(201, 180, 125, 0.25)';
        if (badgeText) badgeText.style.display = 'none';
      } else if (!isProject && !isHoverable && currentMode !== 'default') {
        currentMode = 'default';
        dot.style.opacity = '1';
        trailer.style.width = '32px';
        trailer.style.height = '32px';
        trailer.style.backgroundColor = 'transparent';
        trailer.style.borderColor = 'rgba(255, 255, 255, 0.45)';
        trailer.style.boxShadow = 'none';
        if (badgeText) badgeText.style.display = 'none';
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
      dot.style.opacity = '0';
      trailer.style.opacity = '0';
    };

    const onMouseEnter = () => {
      isVisible = true;
      dot.style.opacity = '1';
      trailer.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Highly responsive animation loop: Follows immediately without lag or drifting
    let animId;
    const renderLoop = () => {
      // Ultra-snappy follow factor (0.75 for immediate fluid alignment without delay)
      const dx = mouseX - trailerX;
      const dy = mouseY - trailerY;

      // Close snapping when near target to prevent any drifting or overshoot
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        trailerX = mouseX;
        trailerY = mouseY;
      } else {
        trailerX += dx * 0.75;
        trailerY += dy * 0.75;
      }

      trailer.style.transform = `translate3d(${trailerX}px, ${trailerY}px, 0) translate(-50%, -50%)`;
      animId = requestAnimationFrame(renderLoop);
    };
    animId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Pinpoint inner dot (Direct DOM transform, 0 re-renders) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#C9B47D] pointer-events-none z-[10000] opacity-0"
        style={{
          willChange: 'transform',
          transition: 'opacity 0.15s ease',
        }}
      />

      {/* Trailing circle - NO transition: transform or transition: all to guarantee ZERO lag! */}
      <div
        ref={trailerRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/45 bg-transparent flex items-center justify-center pointer-events-none z-[9999] opacity-0"
        style={{
          willChange: 'transform',
          transition: 'width 0.2s cubic-bezier(0.16, 1, 0.3, 1), height 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.15s ease',
        }}
      >
        <span
          ref={badgeTextRef}
          className="text-black font-condensed tracking-wider font-bold text-xs pointer-events-none select-none"
          style={{ display: 'none' }}
        >
          VIEW ↗
        </span>
      </div>
    </div>
  );
}
