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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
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

    // --- Vivid Studio & Jewel-Tone Lighting (Matching TechCanvas3D richness) ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xdfc692, 4.0);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);

    const cyanLight = new THREE.DirectionalLight(0x61dafb, 2.4);
    cyanLight.position.set(-10, -6, 8);
    scene.add(cyanLight);

    const roseLight = new THREE.DirectionalLight(0xf472b6, 1.8);
    roseLight.position.set(10, -10, 6);
    scene.add(roseLight);

    let cursorLight = null;
    if (!isMobile) {
      cursorLight = new THREE.PointLight(0xfff1d0, 0, 24);
      cursorLight.position.set(0, 0, 7);
      scene.add(cursorLight);
    }

    // --- Shared Geometries ---
    const sharedBoxGeo = new THREE.BoxGeometry(1.85, 1.85, 0.42);
    const sharedEdgeGeo = new THREE.EdgesGeometry(sharedBoxGeo);
    const sharedRingGeo = isMobile ? null : new THREE.TorusGeometry(1.48, 0.036, 8, 36);
    const crystalGeo = new THREE.IcosahedronGeometry(2.1, 0);
    const crystalEdgeGeo = new THREE.EdgesGeometry(crystalGeo);
    const particleGeo = new THREE.SphereGeometry(1, 10, 10);

    const disposableTextures = [];
    const disposableMaterials = [];

    const createBadgeTexture = ({
      title,
      sub = '',
      bgColor1 = '#1a1a1a',
      bgColor2 = '#080808',
      textColor = '#FFFFFF',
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

      // Vibrant metallic outer border
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 16;
      ctx.stroke();

      // Crisp inner highlight border
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.font = '900 132px "Bebas Neue", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, 256, sub ? 215 : 256);

      if (sub) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.font = '700 44px "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sub, 256, 358);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      disposableTextures.push(texture);
      return texture;
    };

    // Vivid Jewel-Tone & Champagne Gold 3D Project Cubes framed cleanly inside viewport
    const itemsConfig = [
      {
        title: '01',
        sub: 'BLOOD TN',
        accentColor: '#F43F5E',
        bgColor1: '#881337',
        bgColor2: '#2A0510',
        textColor: '#FFE4E6',
        xFrac: -0.68,
        yFrac: 0.72,
        z: 1.1,
        scale: 1.05,
        speed: 1.0,
      },
      {
        title: '02',
        sub: 'NOVACAL',
        accentColor: '#DFC692',
        bgColor1: '#5C4718',
        bgColor2: '#1A1305',
        textColor: '#FFF1D0',
        xFrac: 0.68,
        yFrac: 0.68,
        z: 1.3,
        scale: 1.08,
        speed: 1.12,
        isOrbital: true,
      },
      {
        title: '03',
        sub: 'APEX LAB',
        accentColor: '#10B981',
        bgColor1: '#065F46',
        bgColor2: '#02231A',
        textColor: '#6EE7B7',
        xFrac: -0.7,
        yFrac: 0.02,
        z: 1.2,
        scale: 1.02,
        speed: 0.94,
      },
      {
        title: 'REACT',
        sub: '3D UI',
        accentColor: '#38BDF8',
        bgColor1: '#0E557D',
        bgColor2: '#041C2C',
        textColor: '#7DD3FC',
        xFrac: 0.7,
        yFrac: -0.02,
        z: 1.35,
        scale: 1.04,
        speed: 1.06,
        isAtom: true,
      },
      {
        title: 'LIVE',
        sub: 'VERCEL',
        accentColor: '#60A5FA',
        bgColor1: '#1E3A8A',
        bgColor2: '#091334',
        textColor: '#DBEAFE',
        xFrac: -0.66,
        yFrac: -0.68,
        z: 1.0,
        scale: 1.02,
        speed: 0.98,
      },
      {
        title: 'AI',
        sub: 'SYSTEMS',
        accentColor: '#C084FC',
        bgColor1: '#5B21B6',
        bgColor2: '#1E0B44',
        textColor: '#EDE9FE',
        xFrac: 0.66,
        yFrac: -0.66,
        z: 1.15,
        scale: 1.06,
        speed: 1.08,
        isOrbital: true,
      },
    ];

    const initialBounds = getVisibleHalfBounds(width / height);
    const meshesData = [];

    itemsConfig.forEach((cfg) => {
      const group = new THREE.Group();
      const bx = cfg.xFrac * Math.max(3.4, initialBounds.halfW - 1.35);
      const by = cfg.yFrac * Math.max(3.4, initialBounds.halfH - 1.35);
      group.position.set(bx, by, cfg.z);

      const texture = createBadgeTexture(cfg);

      const frontMat = new THREE.MeshStandardMaterial({
        map: texture,
        metalness: 0.78,
        roughness: 0.2,
      });
      disposableMaterials.push(frontMat);

      const bodyMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.bgColor2),
        metalness: 0.85,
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
        opacity: 0.82,
      });
      disposableMaterials.push(edgeMat);
      group.add(new THREE.LineSegments(sharedEdgeGeo, edgeMat));

      if (cfg.isAtom && sharedRingGeo) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        });
        disposableMaterials.push(ringMat);
        const r1 = new THREE.Mesh(sharedRingGeo, ringMat);
        r1.rotation.x = Math.PI / 3;
        const r2 = new THREE.Mesh(sharedRingGeo, ringMat);
        r2.rotation.y = Math.PI / 3;
        const r3 = new THREE.Mesh(sharedRingGeo, ringMat);
        r3.rotation.z = Math.PI / 4;
        group.add(r1, r2, r3);
        group.userData.rings = [r1, r2, r3];
      } else if (cfg.isOrbital && sharedRingGeo) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(cfg.accentColor),
          wireframe: true,
          transparent: true,
          opacity: 0.42,
        });
        disposableMaterials.push(ringMat);
        const r1 = new THREE.Mesh(sharedRingGeo, ringMat);
        r1.rotation.x = Math.PI / 2.6;
        const r2 = new THREE.Mesh(sharedRingGeo, ringMat);
        r2.rotation.y = Math.PI / 3;
        group.add(r1, r2);
        group.userData.rings = [r1, r2];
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

    // --- Two Sculpted 3D Wireframe Polyhedron Gyroscopes in Deep Background ---
    const crystals = [];
    const crystalSpecs = [
      { yFrac: 0.34, z: -2.5, color: 0xc9b47d, scale: 1.35, speed: 0.35 },
      { yFrac: -0.34, z: -2.8, color: 0x38bdf8, scale: 1.25, speed: -0.3 },
    ];

    crystalSpecs.forEach((spec) => {
      const cGroup = new THREE.Group();
      const cLineMat = new THREE.LineBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.24,
      });
      disposableMaterials.push(cLineMat);

      const wireframe = new THREE.LineSegments(crystalEdgeGeo, cLineMat);
      cGroup.add(wireframe);

      if (sharedRingGeo) {
        const orbitMat = new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: 0.18,
          wireframe: true,
        });
        disposableMaterials.push(orbitMat);
        const orbit = new THREE.Mesh(sharedRingGeo, orbitMat);
        orbit.scale.setScalar(1.9);
        orbit.rotation.x = Math.PI / 2.4;
        cGroup.add(orbit);
      }

      cGroup.position.set(0, spec.yFrac * Math.max(3.4, initialBounds.halfH - 1.35), spec.z);
      cGroup.scale.setScalar(spec.scale);
      scene.add(cGroup);
      crystals.push({ group: cGroup, spec });
    });

    // --- 38 Luminous Champagne & Cyan Stardust Micro-Particles ---
    const particleCount = isMobile ? 16 : 38;
    const particles = [];
    const particlePalette = [0xc9b47d, 0xdfc692, 0x38bdf8, 0xf5e8c7, 0xf472b6];

    for (let i = 0; i < particleCount; i++) {
      const pMat = new THREE.MeshBasicMaterial({
        color: particlePalette[i % particlePalette.length],
        transparent: true,
        opacity: 0.3 + Math.random() * 0.4,
      });
      disposableMaterials.push(pMat);

      const pMesh = new THREE.Mesh(particleGeo, pMat);
      const pScale = 0.04 + Math.random() * 0.065;
      pMesh.scale.setScalar(pScale);

      const px = (Math.random() - 0.5) * Math.max(6, initialBounds.halfW * 1.65);
      const py = (Math.random() - 0.5) * Math.max(6, initialBounds.halfH * 1.65);
      const pz = -1.5 + Math.random() * 4.5;

      pMesh.position.set(px, py, pz);
      scene.add(pMesh);

      particles.push({
        mesh: pMesh,
        baseX: px,
        baseY: py,
        baseZ: pz,
        speed: 0.45 + Math.random() * 0.7,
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
        hoverWeight += (1 - hoverWeight) * 0.16;
      } else {
        hoverWeight += (0 - hoverWeight) * 0.1;
      }

      mousePos.x += (targetMousePos.x - mousePos.x) * 0.2;
      mousePos.y += (targetMousePos.y - mousePos.y) * 0.2;

      if (cursorLight) {
        if (hoverWeight > 0.01) {
          cursorLight.position.x = mousePos.x * 8;
          cursorLight.position.y = mousePos.y * 5;
          cursorLight.position.z = 6;
          cursorLight.intensity = 3.8 * hoverWeight;
        } else {
          cursorLight.intensity = 0;
        }
      }

      const targetCamX = mousePos.x * 0.85 * hoverWeight;
      const targetCamY = mousePos.y * 0.75 * hoverWeight;
      camera.position.x += (targetCamX - camera.position.x) * 0.12;
      camera.position.y += (targetCamY - camera.position.y) * 0.12;
      camera.lookAt(0, 0, 0);

      meshesData.forEach((item) => {
        const { group, basePos, speed, phase } = item;

        const floatY = Math.sin(elapsed * 1.3 * speed + phase) * 0.32;
        const floatX = Math.cos(elapsed * 0.9 * speed + phase) * 0.2;
        const idleRotX = Math.sin(elapsed * 0.65 * speed + phase) * 0.22;
        const idleRotY = Math.cos(elapsed * 0.75 * speed + phase) * 0.28;

        if (hoverWeight > 0.01) {
          const dx = group.position.x - mousePos.x * 6;
          const dy = group.position.y - mousePos.y * 5;
          const distSq = dx * dx + dy * dy;
          const repelFactor = Math.max(0, 2.1 - Math.sqrt(distSq)) * 0.24;

          const targetPosX = basePos.x + floatX + dx * repelFactor * hoverWeight;
          const targetPosY = basePos.y + floatY + dy * repelFactor * hoverWeight;

          group.position.x += (targetPosX - group.position.x) * 0.15;
          group.position.y += (targetPosY - group.position.y) * 0.15;

          const targetRotX = idleRotX + mousePos.y * 0.65 * hoverWeight;
          const targetRotY = idleRotY + mousePos.x * 0.75 * hoverWeight;

          group.rotation.x += (targetRotX - group.rotation.x) * 0.15;
          group.rotation.y += (targetRotY - group.rotation.y) * 0.15;
        } else {
          group.position.x += (basePos.x + floatX - group.position.x) * 0.08;
          group.position.y += (basePos.y + floatY - group.position.y) * 0.08;
          group.rotation.x += (idleRotX - group.rotation.x) * 0.08;
          group.rotation.y += (idleRotY - group.rotation.y) * 0.08;
        }

        if (group.userData.rings) {
          group.userData.rings.forEach((ring, idx) => {
            ring.rotation.z += 0.018 * (idx + 1) * 0.6;
            ring.rotation.x += 0.012;
          });
        }
      });

      crystals.forEach(({ group, spec }) => {
        group.rotation.y = elapsed * spec.speed + mousePos.x * 0.45 * hoverWeight;
        group.rotation.x = Math.sin(elapsed * 0.4) * 0.35 - mousePos.y * 0.35 * hoverWeight;
      });

      particles.forEach((p) => {
        p.mesh.position.y = p.baseY + Math.sin(elapsed * p.speed + p.phase) * 0.4;
        p.mesh.position.x = p.baseX + Math.cos(elapsed * p.speed * 0.7 + p.phase) * 0.28;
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

      const bounds = getVisibleHalfBounds(aspect);
      meshesData.forEach((item) => {
        item.basePos.x = item.cfg.xFrac * Math.max(3.4, bounds.halfW - 1.35);
        item.basePos.y = item.cfg.yFrac * Math.max(3.4, bounds.halfH - 1.35);
      });
      crystals.forEach(({ group, spec }) => {
        group.position.y = spec.yFrac * Math.max(3.4, bounds.halfH - 1.35);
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
      crystalGeo.dispose();
      crystalEdgeGeo.dispose();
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
