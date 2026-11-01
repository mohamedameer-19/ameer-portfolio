import React, { useEffect, useState, useCallback } from 'react';
import HelloCanvas3D from './HelloCanvas3D';

export default function Loader({ onComplete }) {
  // Directly start with the 3D HELLO typography entrance (no loading/counter page)
  const [phase, setPhase] = useState('hello'); // 'hello' | 'transition'
  const [isOpening, setIsOpening] = useState(false);

  // When HelloCanvas3D finishes its physics drop sequence
  const handleHelloFinished = useCallback(() => {
    // Hold complete 3D cursive "hello" briefly then trigger the stepped aperture transition
    setTimeout(() => {
      setPhase('transition');
    }, 400);
  }, []);

  // When transition phase starts, kick off the stepped columns expansion
  useEffect(() => {
    if (phase === 'transition') {
      // Trigger animation on next frame for reliable CSS transition
      const startTimer = setTimeout(() => {
        setIsOpening(true);
      }, 30);

      // Total transition time: ~980ms (stagger delay 330ms + column duration 600ms + buffer)
      const completeTimer = setTimeout(() => {
        onComplete?.();
      }, 980);

      return () => {
        clearTimeout(startTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [phase, onComplete]);

  // 8 symmetrical columns across 100vw (matching video frame 00:12 - 00:14)
  // Columns 3 & 4 (center) have distance 0 (expand first)
  // Columns 2 & 5 have distance 1
  // Columns 1 & 6 have distance 2
  // Columns 0 & 7 (outer edges) have distance 3 (expand last)
  const columns = [
    { id: 0, dist: 3 },
    { id: 1, dist: 2 },
    { id: 2, dist: 1 },
    { id: 3, dist: 0 },
    { id: 4, dist: 0 },
    { id: 5, dist: 1 },
    { id: 6, dist: 2 },
    { id: 7, dist: 3 },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden pointer-events-none select-none`}
    >
      {/* Black backdrop during 3D Hello phase */}
      <div
        className={`absolute inset-0 bg-[#050505] transition-opacity duration-300 ${
          phase === 'transition' ? 'pointer-events-none' : ''
        }`}
      >
        {/* REALISTIC 3D SOLID HELLO TYPOGRAPHY IN THREE.JS */}
        <div
          className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-300 ${
            phase === 'transition' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <HelloCanvas3D onFinished={handleHelloFinished} />
        </div>
      </div>

      {/* STEPPED CROSS / APERTURE REVEAL TRANSITION (Smooth reveal without any lines) */}
      {phase === 'transition' && (
        <div className="absolute inset-0 z-30 pointer-events-none flex flex-row overflow-hidden">
          {/* 8 Symmetrical Vertical Columns expanding smoothly from center outward with zero line artifacts */}
          {columns.map((col) => (
            <div
              key={col.id}
              className="h-full bg-[#F3E9DF] flex-1"
              style={{
                transformOrigin: 'center',
                transform: isOpening ? 'scaleY(1)' : 'scaleY(0)',
                transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                transitionDelay: `${col.dist * 110}ms`,
                willChange: 'transform',
                marginRight: '-0.5px', // Seamless subpixel coverage without any line or shadow artifact
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
