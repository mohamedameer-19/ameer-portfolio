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

    // --- High-Performance Renderer Setup ---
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

    // --- Luxury Champagne Studio Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xd4c3a3, 3.8);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc9b47d, 2.4);
    rimLight.position.set(-10, -8, 7);
    scene.add(rimLight);

    let cursorLight = null;
    if (!isMobile) {
      cursorLight = new THREE.PointLight(0xfff1d0, 0, 22);
      cursorLight.position.set(0, 0, 7);
      scene.add(cursorLight);
    }

    // --- Shared Geometries ---
    const sharedBoxGeo = new THREE.BoxGeometry(1.55, 1.55, 0.34);
    const sharedEdgeGeo = new THREE.EdgesGeometry(sharedBoxGeo);
    const sharedRingGeo = isMobile ? null : new THREE.TorusGeometry(1.25, 0.03, 8, 32);
    const particleGeo = new THREE.SphereGeometry(1, 10, 10);

    const disposableTextures = [];
    const disposableMaterials = [];

    const createBadgeTexture = ({
      title,
      sub = '',
      bgColor1 = '#1C1810',
      bgColor2 = '#0A0907',
      textColor = '#F5E8C7',
      accentColor = '#C9B47D',
    }) => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 512, 512);
      grad.addColorStop(0, bgColor1);
      grad.addColorStop(1, bgColor2);
      ctx.fillStyle = grad;

      const r = 84;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(512 - r, 0);
      ctx.quadraticCurveTo(512, 0, 512, r);
      ctx.lineTo(512, 512 - r);
      ctx.quadraticCurveTo(512, 512, 512 - r, 512);
      ctx.lineTo(r, 512);
      ctx.quadraticCurveTo(0, 512, 0, 512 - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 14;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.font = '900 120px "Bebas Neue", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, 256, sub ? 215 : 256);

      if (sub) {
        ctx.fillStyle = 'rgba(243, 233, 223, 0.85)';
        ctx.font = '700 42px "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sub, 256, 355);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      disposableTextures.push(texture);
      return texture;
    };

    // Normalized viewport coordinates (xFrac in [-0.66, 0.66], yFrac in [-0.72, 0.72])
    // Guarantee every 3D element stays cleanly INSIDE the visible section bounds at any window size
    const itemsConfig = [
      {
        title: '01',
        sub: 'BLOOD TN',
        accentColor: '#C9B47D',
        bgColor1: '#2D2414',
        bgColor2: '#0D0B07',
        textColor: '#F5E8C7',
        xFrac: -0.64,
        yFrac: 0.68,
        z: 1.0,
        scale: 1.0,
        speed: 1.0,
        hasRing: true,
      },
      {
        title: '02',
        sub: 'NOVACAL',
        accentColor: '#DFC692',
        bgColor1: '#242018',
        bgColor2: '#0B0A08',
        textColor: '#FFFFFF',
        xFrac: 0.64,
        yFrac: 0.62,
        z: 1.2,
        scale: 1.05,
        speed: 1.1,
      },
      {
        title: '03',
        sub: 'APEX LAB',
        accentColor: '#C9B47D',
        bgColor1: '#1F1B12',
        bgColor2: '#0A0906',
        textColor: '#DFC692',
        xFrac: -0.62,
        yFrac: 0.04,
        z: 1.3,
        scale: 0.96,
        speed: 0.92,
      },
      {
        title: 'LIVE',
        sub: 'VERCEL',
        accentColor: '#D4C3A3',
        bgColor1: '#222226',
        bgColor2: '#09090B',
        textColor: '#F3E9DF',
        xFrac: 0.62,
        yFrac: -0.06,
        z: 1.1,
        scale: 0.98,
        speed: 1.05,
        hasRing: true,
      },
      {
        title: 'UI',
        sub: 'REACT 3D',
        accentColor: '#C9B47D',
        bgColor1: '#262014',
        bgColor2: '#0B0A07',
        textColor: '#F5E8C7',
        xFrac: -0.58,
        yFrac: -0.66,
        z: 0.9,
        scale: 0.95,
        speed: 0.96,
      },
      {
        title: 'AI',
        sub: 'BUILD',
        accentColor: '#DFC692',
        bgColor1: '#1D1A14',
        bgColor2: '#090806',
        textColor: '#C9B47D',
        xFrac: 0.6,
        yFrac: -0.64,
        z: 1.1,
        scale: 1.0,
        speed: 1.02,
      },
    ];

    const initialBounds = getVisibleHalfBounds(width / height);
    const meshesData = [];

    itemsConfig.forEach((cfg) => {
      const group = new THREE.Group();
      const bx = cfg.xFrac * Math.max(3.6, initialBounds.halfW - 1.4);
      const by = cfg.yFrac * Math.max(3.4, initialBounds.halfH - 1.3);
      group.position.set(bx, by, cfg.z);

      const texture = createBadgeTexture(cfg);

      const frontMat = new THREE.MeshStandardMaterial({
        map: texture,
        metalness: 0.82,
        roughness: 0.22,
      });
      disposableMaterials.push(frontMat);

      const bodyMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.bgColor2),
        metalness: 0.88,
        roughness: 0.32,
      });
      disposableMaterials.push(bodyMat);

      const mesh = new THREE.Mesh(sharedBoxGeo, [
        bodyMat,
        bodyMat,
        bodyMat,
        bodyMat,
        frontMat,
        bodyMat,
      ]);
      group.add(mesh);

      const edgeMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(cfg.accentColor),
        transparent: true,
        opacity: 0.72,
      });
      disposableMaterials.push(edgeMat);
      group.add(new THREE.LineSegments(sharedEdgeGeo, edgeMat));

      if (cfg.hasRing && sharedRingGeo) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xc9b47d,
          wireframe: true,
          transparent: true,
          opacity: 0.38,
        });
        disposableMaterials.push(ringMat);
        const ring = new THREE.Mesh(sharedRingGeo, ringMat);
        ring.rotation.x = Math.PI / 3;
        group.add(ring);
        group.userData.ring = ring;
      }

      group.scale.setScalar(cfg.scale);
      scene.add(group);

      meshesData.push({
        group,
        cfg,
        basePos: new THREE.Vector3(bx, by, cfg.z),
        speed: cfg.speed,
        phase: Math.random() * Math.PI * 2,
      });
    });

    // --- Subtle Golden Stardust Micro-Particles Across Section ---
    const particleCount = isMobile ? 12 : 26;
    const particles = [];
    const goldTones = [0xc9b47d, 0xdfc692, 0xf5e8c7, 0x9e8b57];

    for (let i = 0; i < particleCount; i++) {
      const pMat = new THREE.MeshBasicMaterial({
        color: goldTones[i % goldTones.length],
        transparent: true,
        opacity: 0.25 + Math.random() * 0.35,
      });
      disposableMaterials.push(pMat);

      const pMesh = new THREE.Mesh(particleGeo, pMat);
      const pScale = 0.035 + Math.random() * 0.055;
      pMesh.scale.setScalar(pScale);

      const px = (Math.random() - 0.5) * Math.max(6, initialBounds.halfW * 1.5);
      const py = (Math.random() - 0.5) * Math.max(6, initialBounds.halfH * 1.5);
      const pz = -1 + Math.random() * 3.5;

      pMesh.position.set(px, py, pz);
      scene.add(pMesh);

      particles.push({
        mesh: pMesh,
        baseX: px,
        baseY: py,
        baseZ: pz,
        speed: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }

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

    const animateFrame = () => {
      animId = requestAnimationFrame(animateFrame);
      const elapsed = clock.getElapsedTime();

      if (isInside && !isMobile) {
        hoverWeight += (1 - hoverWeight) * 0.14;
      } else {
        hoverWeight += (0 - hoverWeight) * 0.1;
      }

      mousePos.x += (targetMousePos.x - mousePos.x) * 0.18;
      mousePos.y += (targetMousePos.y - mousePos.y) * 0.18;

      if (cursorLight) {
        if (hoverWeight > 0.01) {
          cursorLight.position.x = mousePos.x * 8;
          cursorLight.position.y = mousePos.y * 5;
          cursorLight.position.z = 6;
          cursorLight.intensity = 3.2 * hoverWeight;
        } else {
          cursorLight.intensity = 0;
        }
      }

      // Gentle camera parallax so edge cubes stay inside view
      const targetCamX = mousePos.x * 0.9 * hoverWeight;
      const targetCamY = mousePos.y * 0.8 * hoverWeight;
      camera.position.x += (targetCamX - camera.position.x) * 0.12;
      camera.position.y += (targetCamY - camera.position.y) * 0.12;
      camera.lookAt(0, 0, 0);

      meshesData.forEach((item) => {
        const { group, basePos, speed, phase } = item;

        const floatY = Math.sin(elapsed * 1.2 * speed + phase) * 0.28;
        const floatX = Math.cos(elapsed * 0.85 * speed + phase) * 0.18;
        const idleRotX = Math.sin(elapsed * 0.6 * speed + phase) * 0.2;
        const idleRotY = Math.cos(elapsed * 0.7 * speed + phase) * 0.26;

        if (hoverWeight > 0.01) {
          const dx = group.position.x - mousePos.x * 6;
          const dy = group.position.y - mousePos.y * 5;
          const distSq = dx * dx + dy * dy;
          const repelFactor = Math.max(0, 2.0 - Math.sqrt(distSq)) * 0.22;

          const targetPosX = basePos.x + floatX + dx * repelFactor * hoverWeight;
          const targetPosY = basePos.y + floatY + dy * repelFactor * hoverWeight;

          group.position.x += (targetPosX - group.position.x) * 0.14;
          group.position.y += (targetPosY - group.position.y) * 0.14;

          const targetRotX = idleRotX + mousePos.y * 0.55 * hoverWeight;
          const targetRotY = idleRotY + mousePos.x * 0.65 * hoverWeight;

          group.rotation.x += (targetRotX - group.rotation.x) * 0.14;
          group.rotation.y += (targetRotY - group.rotation.y) * 0.14;
        } else {
          group.position.x += (basePos.x + floatX - group.position.x) * 0.08;
          group.position.y += (basePos.y + floatY - group.position.y) * 0.08;
          group.rotation.x += (idleRotX - group.rotation.x) * 0.08;
          group.rotation.y += (idleRotY - group.rotation.y) * 0.08;
        }

        if (group.userData.ring) {
          group.userData.ring.rotation.z += 0.015;
          group.userData.ring.rotation.y += 0.01;
        }
      });

      particles.forEach((p) => {
        p.mesh.position.y = p.baseY + Math.sin(elapsed * p.speed + p.phase) * 0.35;
        p.mesh.position.x = p.baseX + Math.cos(elapsed * p.speed * 0.7 + p.phase) * 0.25;
      });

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

      // Re-clamp cube base positions inside visible viewport bounds
      const bounds = getVisibleHalfBounds(aspect);
      meshesData.forEach((item) => {
        item.basePos.x = item.cfg.xFrac * Math.max(3.6, bounds.halfW - 1.4);
        item.basePos.y = item.cfg.yFrac * Math.max(3.4, bounds.halfH - 1.3);
      });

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

      sharedBoxGeo.dispose();
      sharedEdgeGeo.dispose();
      if (sharedRingGeo) sharedRingGeo.dispose();
      particleGeo.dispose();
      disposableTextures.forEach((t) => t.dispose());
      disposableMaterials.forEach((m) => m.dispose());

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
