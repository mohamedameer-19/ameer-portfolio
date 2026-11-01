import React, { useRef, useState, useEffect } from 'react';

/**
 * Global Premium 3D Interactive Card Component
 * Provides hardware-accelerated perspective tilt, multi-layer depth elevation,
 * dynamic specular glare sheen, and smooth return-to-center physics.
 */
export default function Interactive3DCard({
  children,
  className = '',
  maxTilt = 7,
  scale = 1.015,
  perspective = 1000,
  glare = true,
  dataCursor,
  onClick,
  style = {},
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    if (isTouch) return;

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let animId = null;
    let hovering = false;

    const onMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const normX = (x / rect.width) * 2 - 1;
      const normY = (y / rect.height) * 2 - 1;

      targetRotX = -normY * maxTilt;
      targetRotY = normX * maxTilt;

      if (glare) {
        setGlarePos({
          x: (x / rect.width) * 100,
          y: (y / rect.height) * 100,
          opacity: 0.16,
        });
      }
    };

    const onMouseEnter = () => {
      hovering = true;
      setIsHovered(true);
      if (!animId) {
        loop();
      }
    };

    const onMouseLeave = () => {
      hovering = false;
      setIsHovered(false);
      targetRotX = 0;
      targetRotY = 0;
      if (glare) {
        setGlarePos((prev) => ({ ...prev, opacity: 0 }));
      }
    };

    const loop = () => {
      currentRotX += (targetRotX - currentRotX) * 0.14;
      currentRotY += (targetRotY - currentRotY) * 0.14;

      const currentScale = hovering ? scale : 1.0;
      const currentZ = hovering ? 12 : 0;

      card.style.transform = `perspective(${perspective}px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translateZ(${currentZ}px) scale3d(${currentScale}, ${currentScale}, 1)`;

      // Stop RAF when back to neutral rest position
      if (!hovering && Math.abs(currentRotX) < 0.05 && Math.abs(currentRotY) < 0.05) {
        card.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0) scale3d(1, 1, 1)`;
        animId = null;
        return;
      }

      animId = requestAnimationFrame(loop);
    };

    card.addEventListener('mousemove', onMouseMove, { passive: true });
    card.addEventListener('mouseenter', onMouseEnter);
    card.addEventListener('mouseleave', onMouseLeave);

    return () => {
      card.removeEventListener('mousemove', onMouseMove);
      card.removeEventListener('mouseenter', onMouseEnter);
      card.removeEventListener('mouseleave', onMouseLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [maxTilt, scale, perspective, glare]);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      data-cursor={dataCursor}
      className={`relative ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        transition: isHovered ? 'box-shadow 0.25s ease' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
        ...style,
      }}
    >
      {/* Dynamic Specular Sheen / Glare Layer */}
      {glare && (
        <div
          className="absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden z-40 transition-opacity duration-300"
          style={{ opacity: glarePos.opacity }}
        >
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              background: `radial-gradient(circle 350px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.22), transparent 70%)`,
            }}
          />
        </div>
      )}

      {children}
    </div>
  );
}

