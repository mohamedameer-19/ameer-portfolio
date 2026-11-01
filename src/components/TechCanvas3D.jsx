import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TechCanvas3D({ containerRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const parent = containerRef?.current || mount;
    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- High-Performance Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 15);

    // --- Optimized Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xc9b47d, 3.5);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);

    const cyanLight = new THREE.DirectionalLight(0x61dafb, 2.0);
    cyanLight.position.set(-10, -6, 6);
    scene.add(cyanLight);

    let cursorLight = null;
    if (!isMobile) {
      cursorLight = new THREE.PointLight(0xfff1d0, 0, 18);
      cursorLight.position.set(0, 0, 6);
      scene.add(cursorLight);
    }

    // --- Shared Geometries (Reused across all badges for 90% less GPU memory) ---
    const sharedBoxGeo = new THREE.BoxGeometry(2.1, 2.1, 0.48);
    const sharedEdgeGeo = new THREE.EdgesGeometry(sharedBoxGeo);
    const sharedTorusGeo = isMobile ? null : new THREE.TorusGeometry(1.65, 0.04, 6, 24);

    // Track all disposable resources for clean garbage collection
    const disposableTextures = [];
    const disposableMaterials = [];

    // --- Texture Generator ---
    const createBadgeTexture = ({
      title,
      sub = '',
      bgColor1 = '#1a1a1a',
      bgColor2 = '#080808',
      textColor = '#FFFFFF',
      accentColor = '#C9B47D',
      iconChar = ''
    }) => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      // Rounded gradient rectangle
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

      // Outer metallic border
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 16;
      ctx.stroke();

      // Inner subtle border
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Text / Icon
      if (iconChar) {
        ctx.fillStyle = accentColor;
        ctx.font = 'bold 170px "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(iconChar, 256, sub ? 210 : 256);
      } else {
        ctx.fillStyle = textColor;
        ctx.font = '900 135px "Bebas Neue", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, 256, sub ? 220 : 256);
      }

      if (sub) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = '700 48px "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sub, 256, 360);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      disposableTextures.push(texture);
      return texture;
    };

    // --- Tech Items Specifications (C, Python, MongoDB, GitHub, VS Code, Google AI Studio, Antigravity, Lovable) ---
    const itemsConfig = [
      {
        name: 'C',
        title: 'C',
        sub: 'LANG',
        accentColor: '#93C5FD',
        bgColor1: '#1E3A8A',
        bgColor2: '#0B1437',
        textColor: '#FFFFFF',
        pos: [-3.6, 2.3, 0.8],
        scale: 1.25,
        speed: 1.0,
      },
      {
        name: 'Python',
        title: 'Py',
        sub: 'PYTHON',
        accentColor: '#38BDF8',
        bgColor1: '#0e557d',
        bgColor2: '#041c2c',
        textColor: '#FFD438',
        pos: [-1.2, 2.7, 1.8],
        scale: 1.3,
        speed: 1.15,
      },
      {
        name: 'MongoDB',
        title: 'MDB',
        sub: 'MONGODB',
        accentColor: '#10B981',
        bgColor1: '#064E3B',
        bgColor2: '#022C22',
        textColor: '#34D399',
        pos: [2.0, 2.4, 1.1],
        scale: 1.25,
        speed: 0.95,
      },
      {
        name: 'GitHub',
        title: 'GIT',
        sub: 'HUB',
        accentColor: '#FFFFFF',
        bgColor1: '#27272A',
        bgColor2: '#09090B',
        textColor: '#FFFFFF',
        pos: [3.8, 0.3, 1.3],
        scale: 1.2,
        speed: 0.9,
      },
      {
        name: 'VS Code',
        title: 'VSC',
        sub: 'CODE',
        accentColor: '#007ACC',
        bgColor1: '#005999',
        bgColor2: '#002B4D',
        textColor: '#38BDF8',
        pos: [2.5, -2.0, 1.6],
        scale: 1.25,
        speed: 1.05,
      },
      {
        name: 'Google AI Studio',
        title: 'AI',
        sub: 'GOOGLE',
        accentColor: '#4285F4',
        bgColor1: '#1A365D',
        bgColor2: '#0D1B2A',
        textColor: '#60A5FA',
        pos: [-0.3, -2.6, 1.3],
        scale: 1.3,
        speed: 1.1,
      },
      {
        name: 'Antigravity',
        title: 'AGY',
        sub: 'GRAVITY',
        accentColor: '#C9B47D',
        bgColor1: '#3D3114',
        bgColor2: '#120F06',
        textColor: '#F5E8C7',
        pos: [-3.4, -1.8, 1.4],
        scale: 1.25,
        speed: 0.95,
      },
      {
        name: 'Lovable',
        title: 'LVB',
        sub: 'LOVABLE',
        accentColor: '#EC4899',
        bgColor1: '#831843',
        bgColor2: '#380718',
        textColor: '#F472B6',
        pos: [0.6, 0.2, 2.2],
        scale: 1.35,
        speed: 1.2,
      },
    ];

    const meshesData = [];

    itemsConfig.forEach((cfg) => {
      const group = new THREE.Group();
      group.position.set(...cfg.pos);

      const texture = createBadgeTexture(cfg);

      // Fast, high-contrast MeshStandardMaterial (Hardware-Accelerated)
      const frontMat = new THREE.MeshStandardMaterial({
        map: texture,
        metalness: 0.8,
        roughness: 0.22,
      });
      disposableMaterials.push(frontMat);

      const bodyMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.bgColor2),
        metalness: 0.85,
        roughness: 0.35,
      });
      disposableMaterials.push(bodyMat);

      const materials = [
        bodyMat, bodyMat, bodyMat, bodyMat, frontMat, bodyMat
      ];

      const mesh = new THREE.Mesh(sharedBoxGeo, materials);
      group.add(mesh);

      // Edge line
      const edgeMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(cfg.accentColor),
        transparent: true,
        opacity: 0.7,
      });
      disposableMaterials.push(edgeMat);
      const edgeLine = new THREE.LineSegments(sharedEdgeGeo, edgeMat);
      group.add(edgeLine);

      // Orbiting 3D rings for React (Desktop only)
      if (cfg.isReact && sharedTorusGeo) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x61dafb,
          wireframe: true,
          transparent: true,
          opacity: 0.5,
        });
        disposableMaterials.push(ringMat);

        const r1 = new THREE.Mesh(sharedTorusGeo, ringMat);
        r1.rotation.x = Math.PI / 3;

        const r2 = new THREE.Mesh(sharedTorusGeo, ringMat);
        r2.rotation.y = Math.PI / 3;

        const r3 = new THREE.Mesh(sharedTorusGeo, ringMat);
        r3.rotation.z = Math.PI / 4;

        group.add(r1, r2, r3);
        group.userData.reactRings = [r1, r2, r3];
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

    // --- CACHED BOUNDS MOUSE INTERACTION (Zero forced reflows) ---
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

      const inBounds = (
        e.clientX >= cachedRect.left &&
        e.clientX <= cachedRect.right &&
        e.clientY >= cachedRect.top &&
        e.clientY <= cachedRect.bottom
      );

      if (inBounds) {
        isInside = true;
        const normX = ((e.clientX - cachedRect.left) / cachedRect.width) * 2 - 1;
        const normY = -(((e.clientY - cachedRect.top) / cachedRect.height) * 2 - 1);
        targetMousePos.x = Math.max(-1, Math.min(1, normX));
        targetMousePos.y = Math.max(-1, Math.min(1, normY));
      } else {
        if (isInside) {
          isInside = false;
          targetMousePos.x = 0;
          targetMousePos.y = 0;
        }
      }
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleWindowMouseMove, { passive: true });
    }

    // --- VISIBILITY & TAB THROTTLING ---
    let isVisible = true;
    let isTabActive = true;
    let animId = null;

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

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();

    const animateFrame = () => {
      animId = requestAnimationFrame(animateFrame);
      const elapsed = clock.getElapsedTime();

      // Smooth hover weight
      if (isInside && !isMobile) {
        hoverWeight += (1 - hoverWeight) * 0.16;
      } else {
        hoverWeight += (0 - hoverWeight) * 0.12;
      }

      // Snappy mouse damping
      mousePos.x += (targetMousePos.x - mousePos.x) * 0.22;
      mousePos.y += (targetMousePos.y - mousePos.y) * 0.22;

      // Cursor light update
      if (cursorLight) {
        if (hoverWeight > 0.01) {
          cursorLight.position.x = mousePos.x * 9;
          cursorLight.position.y = mousePos.y * 6;
          cursorLight.position.z = 5;
          cursorLight.intensity = 3.2 * hoverWeight;
        } else {
          cursorLight.intensity = 0;
        }
      }

      // Camera parallax
      const targetCamX = mousePos.x * 2.2 * hoverWeight;
      const targetCamY = mousePos.y * 1.8 * hoverWeight;
      camera.position.x += (targetCamX - camera.position.x) * 0.14;
      camera.position.y += (targetCamY - camera.position.y) * 0.14;
      camera.lookAt(0, 0, 0);

      // Animate 3D Tech Badges
      meshesData.forEach((item) => {
        const { group, basePos, speed, phase } = item;

        const floatY = Math.sin(elapsed * 1.3 * speed + phase) * 0.35;
        const floatX = Math.cos(elapsed * 0.9 * speed + phase) * 0.22;
        const idleRotX = Math.sin(elapsed * 0.6 * speed + phase) * 0.18;
        const idleRotY = Math.cos(elapsed * 0.7 * speed + phase) * 0.24;

        if (hoverWeight > 0.01) {
          const dx = group.position.x - mousePos.x * 7;
          const dy = group.position.y - mousePos.y * 5;
          const distSq = dx * dx + dy * dy;
          const repelFactor = Math.max(0, 2.2 - Math.sqrt(distSq)) * 0.4;

          const targetPosX = basePos.x + floatX + (dx * repelFactor + mousePos.x * 1.5) * hoverWeight;
          const targetPosY = basePos.y + floatY + (dy * repelFactor + mousePos.y * 1.2) * hoverWeight;

          group.position.x += (targetPosX - group.position.x) * 0.16;
          group.position.y += (targetPosY - group.position.y) * 0.16;

          const targetRotX = idleRotX + (mousePos.y * 0.6) * hoverWeight;
          const targetRotY = idleRotY + (mousePos.x * 0.7) * hoverWeight;

          group.rotation.x += (targetRotX - group.rotation.x) * 0.16;
          group.rotation.y += (targetRotY - group.rotation.y) * 0.16;
        } else {
          group.position.x += (basePos.x + floatX - group.position.x) * 0.08;
          group.position.y += (basePos.y + floatY - group.position.y) * 0.08;
          group.rotation.x += (idleRotX - group.rotation.x) * 0.08;
          group.rotation.y += (idleRotY - group.rotation.y) * 0.08;
        }

        // Spin React rings
        if (group.userData.reactRings) {
          const [r1, r2, r3] = group.userData.reactRings;
          r1.rotation.z += 0.025;
          r2.rotation.x += 0.02;
          r3.rotation.y += 0.015;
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

    // Only run animation when IntersectionObserver detects section in viewport
    // startAnimation() will be called by observer when visible

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      if (!mount) return;
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (width === 0 || height === 0) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      updateCachedRect();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // --- FULL DISPOSAL & CLEANUP ON UNMOUNT ---
    return () => {
      stopAnimation();
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateCachedRect);
      if (!isMobile) {
        window.removeEventListener('mousemove', handleWindowMouseMove);
      }

      // Dispose of shared geometries
      sharedBoxGeo.dispose();
      sharedEdgeGeo.dispose();
      if (sharedTorusGeo) sharedTorusGeo.dispose();

      // Dispose of textures and materials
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
