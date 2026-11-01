import React, { useRef, useEffect } from 'react';

export default function InteractiveElasticString() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!container || !path || !svg) return;

    let width = container.clientWidth || 600;
    const height = 100;
    const restY = 50;

    let currentX = width / 2;
    let currentY = restY;
    let targetX = width / 2;
    let targetY = restY;
    let vy = 0;
    let isHovered = false;
    let animId = null;

    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const updatePath = (cx, cy) => {
      path.setAttribute('d', `M 0 ${restY} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${width} ${restY}`);
    };

    updatePath(currentX, currentY);

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      isHovered = true;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      targetX = Math.max(0, Math.min(width, clientX - rect.left));
      targetY = Math.max(5, Math.min(height - 5, clientY - rect.top));
    };

    const onPointerEnter = (e) => {
      isHovered = true;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      targetX = clientX - rect.left;
      targetY = clientY - rect.top;
    };

    const onPointerLeave = () => {
      isHovered = false;
      // Provide an initial pluck impulse proportional to distance pulled
      vy = (restY - currentY) * 0.24;
    };

    container.addEventListener('mouseenter', onPointerEnter);
    container.addEventListener('mousemove', onPointerMove, { passive: true });
    container.addEventListener('mouseleave', onPointerLeave);

    container.addEventListener('touchstart', onPointerEnter, { passive: true });
    container.addEventListener('touchmove', onPointerMove, { passive: true });
    container.addEventListener('touchend', onPointerLeave, { passive: true });

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 600;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      if (!isHovered) {
        currentX = width / 2;
        targetX = width / 2;
      }
      updatePath(currentX, currentY);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const loop = () => {
      if (isHovered) {
        // Fluidly track cursor with elastic tension
        currentX += (targetX - currentX) * 0.32;
        currentY += (targetY - currentY) * 0.32;
        updatePath(currentX, currentY);
      } else {
        // Physical damped harmonic oscillation (plucked guitar string physics)
        const force = (restY - currentY) * 0.12; // Spring stiffness
        vy = (vy + force) * 0.88; // Damping decay
        currentY += vy;
        currentX += (width / 2 - currentX) * 0.08;

        if (Math.abs(vy) > 0.01 || Math.abs(currentY - restY) > 0.02) {
          updatePath(currentX, currentY);
        } else {
          currentY = restY;
          currentX = width / 2;
          updatePath(currentX, currentY);
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mouseenter', onPointerEnter);
      container.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mouseleave', onPointerLeave);
      container.removeEventListener('touchstart', onPointerEnter);
      container.removeEventListener('touchmove', onPointerMove);
      container.removeEventListener('touchend', onPointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-xl mx-auto h-24 -my-6 flex items-center justify-center cursor-pointer select-none pointer-events-auto"
      title="Interactive Elastic String — Pull or hover to pluck!"
    >
      <svg
        ref={svgRef}
        className="w-full h-full overflow-visible pointer-events-none"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d="M 0 50 Q 300 50 600 50"
          fill="none"
          stroke="#D4C3A3"
          strokeWidth="1.8"
          strokeLinecap="round"
          style={{
            filter: 'drop-shadow(0 0 6px rgba(212, 195, 163, 0.4))',
          }}
        />
      </svg>
    </div>
  );
}
