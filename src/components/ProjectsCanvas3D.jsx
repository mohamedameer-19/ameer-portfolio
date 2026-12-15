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
    const height = mount.clientHeight || 600;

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
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 16);

    // --- Studio Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xc9b47d, 3.4);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.8);
    rimLight.position.set(-10, -6, 6);
    scene.add(rimLight);

    let cursorLight = null;
    if (!isMobile) {
      cursorLight = new THREE.PointLight(0xfff1d0, 0, 20);
      cursorLight.position.set(0, 0, 7);
      scene.add(cursorLight);
    }

    // --- Shared Geometries ---
    const sharedBoxGeo = new THREE.BoxGeometry(2.0, 2.0, 0.44);
    const sharedEdgeGeo = new THREE.EdgesGeometry(sharedBoxGeo);
    const sharedRingGeo = isMobile ? null : new THREE.TorusGeometry(1.55, 0.035, 6, 24);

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

      const r = 80;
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

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.font = '900 124px "Bebas Neue", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, 256, sub ? 215 : 256);

      if (sub) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.font = '700 44px "Inter", sans-serif';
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

    // Positioned cleanly along outer flanks and upper/lower corners around the centered project stack
    const itemsConfig = [
      {
        title: '01',
        sub: 'BLOOD TN',
        accentColor: '#F43F5E',
        bgColor1: '#4C0519',
        bgColor2: '#140308',
        textColor: '#FDA4AF',
        pos: [-5.6, 3.3, 0.2],
        scale: 1.05,
        speed: 0.95,
      },
      {
        title: '02',
        sub: 'NOVACAL',
        accentColor: '#C9B47D',
        bgColor1: '#3D3114',
        bgColor2: '#120F06',
        textColor: '#F5E8C7',
        pos: [5.7, 3.0, 0.4],
        scale: 1.08,
        speed: 1.05,
        hasRing: true,
      },
      {
        title: '03',
        sub: 'APEX LAB',
        accentColor: '#10B981',
        bgColor1: '#064E3B',
        bgColor2: '#022C22',
        textColor: '#6EE7B7',
        pos: [-5.9, -0.3, 0.8],
        scale: 1.02,
        speed: 0.9,
      },
      {
        title: 'LIVE',
        sub: 'VERCEL',
        accentColor: '#FFFFFF',
        bgColor1: '#27272A',
        bgColor2: '#09090B',
        textColor: '#FFFFFF',
        pos: [5.9, -0.4, 0.6],
        scale: 1.02,
        speed: 1.1,
      },
      {
        title: 'UI',
        sub: 'REACT 3D',
        accentColor: '#38BDF8',
        bgColor1: '#0C4A6E',
        bgColor2: '#041C2C',
        textColor: '#7DD3FC',
        pos: [-5.5, -3.5, 0.5],
        scale: 1.04,
        speed: 1.0,
      },
      {
        title: 'AI',
        sub: 'PROJECTS',
        accentColor: '#C9B47D',
        bgColor1: '#29200C',
        bgColor2: '#0C0903',
        textColor: '#DFC692',
        pos: [5.6, -3.4, 0.7],
        scale: 1.06,
        speed: 0.92,
      },
    ];

    const meshesData = [];

    itemsConfig.forEach((cfg) => {
      const group = new THREE.Group();
      group.position.set(...cfg.pos);

      const texture = createBadgeTexture(cfg);

      const frontMat = new THREE.MeshStandardMaterial({
        map: texture,
        metalness: 0.78,
        roughness: 0.24,
      });
      disposableMaterials.push(frontMat);

      const bodyMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.bgColor2),
        metalness: 0.85,
        roughness: 0.35,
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
        opacity: 0.65,
      });
      disposableMaterials.push(edgeMat);
      group.add(new THREE.LineSegments(sharedEdgeGeo, edgeMat));

      if (cfg.hasRing && sharedRingGeo) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xc9b47d,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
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
        basePos: new THREE.Vector3(...cfg.pos),
        speed: cfg.speed,
        phase: Math.random() * Math.PI * 2,
      });
    });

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

      mousePos.x += (targetMousePos.x - mousePos.x) * 0.2;
      mousePos.y += (targetMousePos.y - mousePos.y) * 0.2;

      if (cursorLight) {
        if (hoverWeight > 0.01) {
          cursorLight.position.x = mousePos.x * 10;
          cursorLight.position.y = mousePos.y * 6;
          cursorLight.position.z = 6;
          cursorLight.intensity = 2.8 * hoverWeight;
        } else {
          cursorLight.intensity = 0;
        }
      }

      const targetCamX = mousePos.x * 1.8 * hoverWeight;
      const targetCamY = mousePos.y * 1.5 * hoverWeight;
      camera.position.x += (targetCamX - camera.position.x) * 0.12;
      camera.position.y += (targetCamY - camera.position.y) * 0.12;
      camera.lookAt(0, 0, 0);

      meshesData.forEach((item) => {
        const { group, basePos, speed, phase } = item;

        const floatY = Math.sin(elapsed * 1.2 * speed + phase) * 0.35;
        const floatX = Math.cos(elapsed * 0.85 * speed + phase) * 0.22;
        const idleRotX = Math.sin(elapsed * 0.55 * speed + phase) * 0.18;
        const idleRotY = Math.cos(elapsed * 0.65 * speed + phase) * 0.24;

        if (hoverWeight > 0.01) {
          const dx = group.position.x - mousePos.x * 7;
          const dy = group.position.y - mousePos.y * 5;
          const distSq = dx * dx + dy * dy;
          const repelFactor = Math.max(0, 2.2 - Math.sqrt(distSq)) * 0.35;

          const targetPosX = basePos.x + floatX + (dx * repelFactor + mousePos.x * 1.1) * hoverWeight;
          const targetPosY = basePos.y + floatY + (dy * repelFactor + mousePos.y * 1.0) * hoverWeight;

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

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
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
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden opacity-75"
    />
  );
}
