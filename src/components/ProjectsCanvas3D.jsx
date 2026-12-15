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
    renderer.toneMappingExposure = 1.28;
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

    // --- Luxury Champagne Gold Studio Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d0, 3.8);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc9b47d, 3.0);
    rimLight.position.set(-10, -8, 8);
    scene.add(rimLight);

    let cursorLight = null;
    if (!isMobile) {
      cursorLight = new THREE.PointLight(0xfff1d0, 0, 24);
      cursorLight.position.set(0, 0, 7);
      scene.add(cursorLight);
    }

    // --- Shared Geometries ---
    const sharedBoxGeo = new THREE.BoxGeometry(1.75, 1.75, 0.36);
    const sharedEdgeGeo = new THREE.EdgesGeometry(sharedBoxGeo);
    const moteGeo = new THREE.SphereGeometry(1, 8, 8);

    const disposableTextures = [];
    const disposableMaterials = [];

    // Pure glass & metallic gold tile texture (no text, clean luxury glass sheen)
    const createGlassTileTexture = ({ bgColor1, bgColor2, borderColor }) => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 512, 512);
      grad.addColorStop(0, bgColor1);
      grad.addColorStop(0.55, bgColor2);
      grad.addColorStop(1, '#070708');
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

      // Subtle diagonal specular glass sheen
      const sheen = ctx.createLinearGradient(40, 20, 320, 320);
      sheen.addColorStop(0, 'rgba(255, 241, 208, 0.16)');
      sheen.addColorStop(0.45, 'rgba(201, 180, 125, 0.04)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.fill();

      // Crisp Champagne Gold outer rim
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 14;
      ctx.stroke();

      // Fine inner specular highlight line
      ctx.strokeStyle = 'rgba(255, 246, 224, 0.25)';
      ctx.lineWidth = 4;
      ctx.stroke();

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      disposableTextures.push(texture);
      return texture;
    };

    // 6 Dark Metallic & Champagne Gold 3D Glass Tiles positioned cleanly inside frame
    const tilesConfig = [
      {
        bgColor1: '#352A14',
        bgColor2: '#141008',
        borderColor: '#DFC692',
        edgeHex: 0xdfc692,
        xFrac: -0.7,
        yFrac: 0.72,
        z: 1.0,
        scale: 1.08,
        tiltZ: -0.22,
        speed: 0.95,
      },
      {
        bgColor1: '#1E1E24',
        bgColor2: '#0B0B0E',
        borderColor: '#C9B47D',
        edgeHex: 0xc9b47d,
        xFrac: 0.7,
        yFrac: 0.68,
        z: 1.25,
        scale: 1.02,
        tiltZ: 0.2,
        speed: 1.08,
      },
      {
        bgColor1: '#2A2211',
        bgColor2: '#0E0C07',
        borderColor: '#DFC692',
        edgeHex: 0xdfc692,
        xFrac: -0.72,
        yFrac: 0.02,
        z: 1.3,
        scale: 0.96,
        tiltZ: 0.16,
        speed: 0.9,
      },
      {
        bgColor1: '#1C1B18',
        bgColor2: '#090908',
        borderColor: '#C9B47D',
        edgeHex: 0xc9b47d,
        xFrac: 0.72,
        yFrac: -0.04,
        z: 1.15,
        scale: 1.0,
        tiltZ: -0.18,
        speed: 1.02,
      },
      {
        bgColor1: '#232018',
        bgColor2: '#0C0B08',
        borderColor: '#C9B47D',
        edgeHex: 0xc9b47d,
        xFrac: -0.68,
        yFrac: -0.68,
        z: 1.05,
        scale: 0.98,
        tiltZ: 0.22,
        speed: 1.05,
      },
      {
        bgColor1: '#352A14',
        bgColor2: '#131008',
        borderColor: '#DFC692',
        edgeHex: 0xdfc692,
        xFrac: 0.68,
        yFrac: -0.66,
        z: 1.2,
        scale: 1.06,
        tiltZ: -0.2,
        speed: 0.96,
      },
    ];

    const tilesData = [];

    tilesConfig.forEach((cfg) => {
      const group = new THREE.Group();
      const bx = cfg.xFrac * Math.max(3.4, bounds.halfW - 1.35);
      const by = cfg.yFrac * Math.max(3.4, bounds.halfH - 1.3);
      group.position.set(bx, by, cfg.z);
      group.rotation.z = cfg.tiltZ;

      const texture = createGlassTileTexture(cfg);

      const frontMat = new THREE.MeshPhysicalMaterial({
        map: texture,
        metalness: 0.84,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1.0,
      });
      disposableMaterials.push(frontMat);

      const bodyMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.bgColor2),
        metalness: 0.88,
        roughness: 0.28,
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
        color: cfg.edgeHex,
        transparent: true,
        opacity: 0.78,
      });
      disposableMaterials.push(edgeMat);
      group.add(new THREE.LineSegments(sharedEdgeGeo, edgeMat));

      group.scale.setScalar(cfg.scale);
      scene.add(group);

      tilesData.push({
        group,
        cfg,
        basePos: new THREE.Vector3(bx, by, cfg.z),
        baseTiltZ: cfg.tiltZ,
        speed: cfg.speed,
        phase: Math.random() * Math.PI * 2,
      });
    });

    // --- Subtle Drifting Champagne Gold Micro-Motes ---
    const moteCount = isMobile ? 10 : 20;
    const motes = [];
    const moteColors = [0xc9b47d, 0xdfc692, 0xfff1d0];

    for (let i = 0; i < moteCount; i++) {
      const mMat = new THREE.MeshBasicMaterial({
        color: moteColors[i % moteColors.length],
        transparent: true,
        opacity: 0.22 + Math.random() * 0.28,
      });
      disposableMaterials.push(mMat);

      const mMesh = new THREE.Mesh(moteGeo, mMat);
      const mScale = 0.03 + Math.random() * 0.045;
      mMesh.scale.setScalar(mScale);

      const mx = (Math.random() - 0.5) * Math.max(6, bounds.halfW * 1.6);
      const my = (Math.random() - 0.5) * Math.max(6, bounds.halfH * 1.6);
      const mz = -1 + Math.random() * 3.5;
      mMesh.position.set(mx, my, mz);
      scene.add(mMesh);

      motes.push({
        mesh: mMesh,
        baseX: mx,
        baseY: my,
        speed: 0.4 + Math.random() * 0.5,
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

      mousePos.x += (targetMousePos.x - mousePos.x) * 0.18;
      mousePos.y += (targetMousePos.y - mousePos.y) * 0.18;

      if (cursorLight) {
        if (hoverWeight > 0.01) {
          cursorLight.position.x = mousePos.x * 8;
          cursorLight.position.y = mousePos.y * 5;
          cursorLight.position.z = 6;
          cursorLight.intensity = 3.6 * hoverWeight;
        } else {
          cursorLight.intensity = 0;
        }
      }

      camera.position.x += (mousePos.x * 0.9 * hoverWeight - camera.position.x) * 0.12;
      camera.position.y += (mousePos.y * 0.8 * hoverWeight - camera.position.y) * 0.12;
      camera.lookAt(0, 0, 0);

      tilesData.forEach((item) => {
        const { group, basePos, baseTiltZ, speed, phase } = item;

        const floatY = Math.sin(elapsed * 1.2 * speed + phase) * 0.3;
        const floatX = Math.cos(elapsed * 0.85 * speed + phase) * 0.18;
        const idleRotX = Math.sin(elapsed * 0.6 * speed + phase) * 0.2;
        const idleRotY = Math.cos(elapsed * 0.7 * speed + phase) * 0.25;

        if (hoverWeight > 0.01) {
          const dx = group.position.x - mousePos.x * 6;
          const dy = group.position.y - mousePos.y * 5;
          const distSq = dx * dx + dy * dy;
          const repelFactor = Math.max(0, 2.0 - Math.sqrt(distSq)) * 0.22;

          const targetPosX = basePos.x + floatX + dx * repelFactor * hoverWeight;
          const targetPosY = basePos.y + floatY + dy * repelFactor * hoverWeight;

          group.position.x += (targetPosX - group.position.x) * 0.15;
          group.position.y += (targetPosY - group.position.y) * 0.15;

          const targetRotX = idleRotX + mousePos.y * 0.65 * hoverWeight;
          const targetRotY = idleRotY + mousePos.x * 0.75 * hoverWeight;

          group.rotation.x += (targetRotX - group.rotation.x) * 0.15;
          group.rotation.y += (targetRotY - group.rotation.y) * 0.15;
          group.rotation.z = baseTiltZ + Math.sin(elapsed * 0.5 + phase) * 0.06;
        } else {
          group.position.x += (basePos.x + floatX - group.position.x) * 0.08;
          group.position.y += (basePos.y + floatY - group.position.y) * 0.08;
          group.rotation.x += (idleRotX - group.rotation.x) * 0.08;
          group.rotation.y += (idleRotY - group.rotation.y) * 0.08;
          group.rotation.z += (baseTiltZ - group.rotation.z) * 0.08;
        }
      });

      motes.forEach((m) => {
        m.mesh.position.y = m.baseY + Math.sin(elapsed * m.speed + m.phase) * 0.35;
        m.mesh.position.x = m.baseX + Math.cos(elapsed * m.speed * 0.7 + m.phase) * 0.22;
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

      bounds = getVisibleHalfBounds(aspect);
      tilesData.forEach((item) => {
        item.basePos.x = item.cfg.xFrac * Math.max(3.4, bounds.halfW - 1.35);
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
      moteGeo.dispose();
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
