import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ProjectsCanvas3D({ containerRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const parent = containerRef?.current || mount;
    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || 800;

    // --- High-Performance WebGL Renderer ---
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    const fov = 45;
    const cameraZ = 16;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 1000);
    camera.position.set(0, 0, cameraZ);

    const getVisibleHalfBounds = (aspectRatio) => {
      const halfH = Math.tan((fov * Math.PI) / 360) * cameraZ;
      const halfW = halfH * aspectRatio;
      return { halfW, halfH };
    };

    let bounds = getVisibleHalfBounds(width / height);

    // --- Soft Radial Glow Texture for Neural Nodes ---
    const createGlowTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255, 246, 224, 1)');
      grad.addColorStop(0.22, 'rgba(223, 198, 146, 0.82)');
      grad.addColorStop(0.55, 'rgba(201, 180, 125, 0.22)');
      grad.addColorStop(1, 'rgba(201, 180, 125, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const glowTexture = createGlowTexture();

    // --- 3D Neural Nodes ---
    const nodeCount = isMobile ? 34 : 64;
    const nodes = [];
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);

    const coreGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const coreMatGold = new THREE.MeshBasicMaterial({ color: 0xdfc692 });
    const coreMatIvory = new THREE.MeshBasicMaterial({ color: 0xfff6e0 });

    const spriteMatGold = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xc9b47d,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const spriteMatBright = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xfff1d0,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    for (let i = 0; i < nodeCount; i++) {
      const isHighlight = i % 3 === 0;
      const xFrac = (Math.random() - 0.5) * 1.84; // normalized across visible width
      const yFrac = (Math.random() - 0.5) * 1.84; // normalized across visible height
      const z = -2.8 + Math.random() * 4.8;

      const x = xFrac * bounds.halfW;
      const y = yFrac * bounds.halfH;

      const holder = new THREE.Group();
      holder.position.set(x, y, z);

      const core = new THREE.Mesh(coreGeo, isHighlight ? coreMatIvory : coreMatGold);
      const scale = isHighlight ? 1.25 : 0.8 + Math.random() * 0.45;
      core.scale.setScalar(scale);
      holder.add(core);

      const halo = new THREE.Sprite(isHighlight ? spriteMatBright : spriteMatGold);
      const haloSize = isHighlight ? 0.85 : 0.55 + Math.random() * 0.25;
      halo.scale.set(haloSize, haloSize, 1);
      holder.add(halo);

      nodeGroup.add(holder);

      nodes.push({
        holder,
        halo,
        baseHaloSize: haloSize,
        xFrac,
        yFrac,
        baseZ: z,
        vx: (Math.random() - 0.5) * 0.0014,
        vy: (Math.random() - 0.5) * 0.0014,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.9 + Math.random() * 1.2,
      });
    }

    // --- Dynamic 3D Neural Filaments (Pre-allocated buffers for 0 GC) ---
    // Max possible pairs: N*(N-1)/2 + N cursor synapses
    const maxSegments = (nodeCount * (nodeCount - 1)) / 2 + nodeCount;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    lineGeo.setDrawRange(0, 0);

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(linesMesh);

    // --- Cached Bounds Mouse Interaction ---
    let isInside = false;
    let hoverWeight = 0;
    const mousePos = { x: 0, y: 0 };
    const targetMousePos = { x: 0, y: 0 };

    let cachedRect = parent.getBoundingClientRect();
    const updateCachedRect = () => {
      cachedRect = parent.getBoundingClientRect();
    };

    window.addEventListener('scroll', updateCachedRect, { passive: true });
    window.addEventListener('resize', updateCachedRect, { passive: true });

    const handleWindowMouseMove = (e) => {
      if (!isVisible || isMobile) return;

      const inBounds =
        e.clientX >= cachedRect.left &&
        e.clientX <= cachedRect.right &&
        e.clientY >= cachedRect.top &&
        e.clientY <= cachedRect.bottom;

      if (inBounds) {
        isInside = true;
        const normX = ((e.clientX - cachedRect.left) / cachedRect.width) * 2 - 1;
        const normY = -(((e.clientY - cachedRect.top) / cachedRect.height) * 2 - 1);
        targetMousePos.x = Math.max(-1, Math.min(1, normX));
        targetMousePos.y = Math.max(-1, Math.min(1, normY));
      } else if (isInside) {
        isInside = false;
        targetMousePos.x = 0;
        targetMousePos.y = 0;
      }
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleWindowMouseMove, { passive: true });
    }

    // --- Visibility & Tab Throttling ---
    let isVisible = true;
    let isTabActive = true;
    let animId = null;
    const clock = new THREE.Clock();

    // Champagne Gold RGB (#C9B47D -> 0.788, 0.706, 0.490) & Warm Ivory (#FFF1D0 -> 1.0, 0.945, 0.816)
    const goldR = 0.788;
    const goldG = 0.706;
    const goldB = 0.490;
    const ivoryR = 1.0;
    const ivoryG = 0.945;
    const ivoryB = 0.816;

    const animateFrame = () => {
      animId = requestAnimationFrame(animateFrame);
      const elapsed = clock.getElapsedTime();

      if (isInside && !isMobile) {
        hoverWeight += (1 - hoverWeight) * 0.12;
      } else {
        hoverWeight += (0 - hoverWeight) * 0.08;
      }

      mousePos.x += (targetMousePos.x - mousePos.x) * 0.16;
      mousePos.y += (targetMousePos.y - mousePos.y) * 0.16;

      // Subtle 3D camera parallax
      camera.position.x += (mousePos.x * 1.15 * hoverWeight - camera.position.x) * 0.08;
      camera.position.y += (mousePos.y * 0.95 * hoverWeight - camera.position.y) * 0.08;
      camera.lookAt(0, 0, 0);

      const cursorWorldX = mousePos.x * bounds.halfW;
      const cursorWorldY = mousePos.y * bounds.halfH;

      // 1. Drift & gently pulse each 3D neural node
      for (let i = 0; i < nodeCount; i++) {
        const n = nodes[i];
        n.xFrac += n.vx;
        n.yFrac += n.vy;

        if (n.xFrac > 0.94 || n.xFrac < -0.94) n.vx *= -1;
        if (n.yFrac > 0.94 || n.yFrac < -0.94) n.vy *= -1;

        let nx = n.xFrac * bounds.halfW;
        let ny = n.yFrac * bounds.halfH;
        const nz = n.baseZ + Math.sin(elapsed * 0.7 + n.phase) * 0.35;

        // Subtle magnetic pull toward cursor when inside section
        let cursorBoost = 0;
        if (hoverWeight > 0.01) {
          const dx = cursorWorldX - nx;
          const dy = cursorWorldY - ny;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 4.2 && dist > 0.05) {
            const influence = (1 - dist / 4.2) * hoverWeight;
            nx += dx * influence * 0.12;
            ny += dy * influence * 0.12;
            cursorBoost = influence;
          }
        }

        n.holder.position.set(nx, ny, nz);

        const pulse = 1 + Math.sin(elapsed * n.pulseSpeed + n.phase) * 0.18 + cursorBoost * 0.65;
        n.halo.scale.set(n.baseHaloSize * pulse, n.baseHaloSize * pulse, 1);
      }

      // 2. Build dynamic 3D neural filaments between nearby nodes
      const maxConnectDist = isMobile ? 3.2 : 3.45;
      const maxDistSq = maxConnectDist * maxConnectDist;
      let vertexIndex = 0;

      for (let i = 0; i < nodeCount; i++) {
        const pA = nodes[i].holder.position;

        for (let j = i + 1; j < nodeCount; j++) {
          const pB = nodes[j].holder.position;
          const dx = pA.x - pB.x;
          const dy = pA.y - pB.y;
          const dz = pA.z - pB.z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq) {
            const strength = 1 - Math.sqrt(distSq) / maxConnectDist;
            const alpha = Math.pow(strength, 1.15) * 0.68;

            const idx = vertexIndex * 3;
            linePositions[idx] = pA.x;
            linePositions[idx + 1] = pA.y;
            linePositions[idx + 2] = pA.z;
            linePositions[idx + 3] = pB.x;
            linePositions[idx + 4] = pB.y;
            linePositions[idx + 5] = pB.z;

            lineColors[idx] = goldR * alpha;
            lineColors[idx + 1] = goldG * alpha;
            lineColors[idx + 2] = goldB * alpha;
            lineColors[idx + 3] = goldR * alpha;
            lineColors[idx + 4] = goldG * alpha;
            lineColors[idx + 5] = goldB * alpha;

            vertexIndex += 2;
          }
        }

        // Extra luminous ivory-gold filaments from nodes directly to the mouse cursor
        if (hoverWeight > 0.05) {
          const cdx = pA.x - cursorWorldX;
          const cdy = pA.y - cursorWorldY;
          const cDist = Math.sqrt(cdx * cdx + cdy * cdy);
          const cursorRange = 3.6;

          if (cDist < cursorRange) {
            const cAlpha = (1 - cDist / cursorRange) * hoverWeight * 0.85;
            const idx = vertexIndex * 3;
            linePositions[idx] = pA.x;
            linePositions[idx + 1] = pA.y;
            linePositions[idx + 2] = pA.z;
            linePositions[idx + 3] = cursorWorldX;
            linePositions[idx + 4] = cursorWorldY;
            linePositions[idx + 5] = 0.8;

            lineColors[idx] = ivoryR * cAlpha;
            lineColors[idx + 1] = ivoryG * cAlpha;
            lineColors[idx + 2] = ivoryB * cAlpha;
            lineColors[idx + 3] = ivoryR * cAlpha * 0.5;
            lineColors[idx + 4] = ivoryG * cAlpha * 0.5;
            lineColors[idx + 5] = ivoryB * cAlpha * 0.5;

            vertexIndex += 2;
          }
        }
      }

      lineGeo.setDrawRange(0, vertexIndex);
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const startAnimation = () => {
      if (!animId) {
        clock.start();
        animateFrame();
      }
    };

    const stopAnimation = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && isTabActive && !animId) {
          updateCachedRect();
          startAnimation();
        } else if (!isVisible && animId) {
          stopAnimation();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(parent);

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive && isVisible && !animId) {
        startAnimation();
      } else if (!isTabActive && animId) {
        stopAnimation();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;

      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      bounds = getVisibleHalfBounds(aspect);
      updateCachedRect();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      stopAnimation();
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateCachedRect);
      if (!isMobile) {
        window.removeEventListener('mousemove', handleWindowMouseMove);
      }

      coreGeo.dispose();
      coreMatGold.dispose();
      coreMatIvory.dispose();
      spriteMatGold.dispose();
      spriteMatBright.dispose();
      glowTexture.dispose();
      lineGeo.dispose();
      lineMat.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [containerRef]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden"
    />
  );
}
