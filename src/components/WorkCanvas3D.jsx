import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import helvetikerFontData from '../assets/fonts/helvetiker_bold.typeface.json';

export default function WorkCanvas3D({ containerRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const parent = containerRef?.current || mount;
    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;

    const getWidth = () => mount.clientWidth || window.innerWidth;
    const getHeight = () => mount.clientHeight || (isMobile ? 420 : 560);

    let currentW = getWidth();
    let currentH = getHeight();

    // --- High-Performance WebGL Renderer ---
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(currentW, currentH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, currentW / currentH, 0.1, 1000);
    camera.position.set(0, 0, 46);

    // --- Master Scene Groups ---
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const lettersGroup = new THREE.Group();
    masterGroup.add(lettersGroup);

    const particleGroup = new THREE.Group();
    masterGroup.add(particleGroup);

    const disposables = [];

    // --- Physical Luxury Studio Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.2);
    keyLight.position.set(22, 28, 25);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4c3a3, 3.2);
    rimLight.position.set(-24, -20, 18);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfff6ea, 1.6);
    fillLight.position.set(0, -22, 16);
    scene.add(fillLight);

    // Interactive Cursor Spotlight (sweeps across 3D chrome/gold bevels)
    const cursorLight = new THREE.PointLight(0xffe8c8, 0, 50, 1.2);
    cursorLight.position.set(0, 0, 16);
    scene.add(cursorLight);

    // --- Material: Liquid Champagne Gold & Polished Chrome ---
    const goldChromeMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe8d7b8, // Warm champagne gold
      metalness: 0.92, // Mirror-smooth liquid chrome / gold
      roughness: 0.14, // Ultra-fine luster
      clearcoat: 1.0, // High-gloss lacquer coat
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
      emissive: 0x221808,
      emissiveIntensity: 0.25,
      side: THREE.DoubleSide,
    });
    disposables.push(goldChromeMaterial);

    // =========================================================================
    // 1. SCULPTED 3D KINETIC TYPOGRAPHY ("W", "O", "R", "K")
    // =========================================================================
    const loader = new FontLoader();
    const font = loader.parse(helvetikerFontData);

    const letterChars = ['W', 'O', 'R', 'K'];
    const letterItems = [];

    const textSize = isMobile ? 5.2 : 7.2;
    const textDepth = isMobile ? 1.6 : 2.6;
    const textBevelThickness = isMobile ? 0.35 : 0.55;
    const textBevelSize = isMobile ? 0.2 : 0.35;

    const letterGeometries = letterChars.map((char) => {
      const geo = new TextGeometry(char, {
        font,
        size: textSize,
        depth: textDepth,
        curveSegments: 10,
        bevelEnabled: true,
        bevelThickness: textBevelThickness,
        bevelSize: textBevelSize,
        bevelOffset: 0,
        bevelSegments: 4,
      });
      geo.computeBoundingBox();
      disposables.push(geo);
      return geo;
    });

    // Calculate natural widths and center overall word
    const letterWidths = letterGeometries.map((geo) => {
      return geo.boundingBox.max.x - geo.boundingBox.min.x;
    });

    const letterSpacing = isMobile ? 1.2 : 1.8;
    const totalWordWidth =
      letterWidths.reduce((sum, w) => sum + w, 0) + (letterChars.length - 1) * letterSpacing;

    let currentLetterX = -totalWordWidth * 0.5;

    letterGeometries.forEach((geo, idx) => {
      const charWidth = letterWidths[idx];
      const charHeight = geo.boundingBox.max.y - geo.boundingBox.min.y;

      // Center geometry around its own anchor point for dynamic individual rotation
      geo.translate(
        -(geo.boundingBox.min.x + charWidth * 0.5),
        -(geo.boundingBox.min.y + charHeight * 0.5),
        -textDepth * 0.5
      );

      const letterMesh = new THREE.Mesh(geo, goldChromeMaterial);
      const baseX = currentLetterX + charWidth * 0.5;
      const baseY = 0;
      letterMesh.position.set(baseX, baseY, 0);
      lettersGroup.add(letterMesh);

      letterItems.push({
        mesh: letterMesh,
        char: letterChars[idx],
        baseX,
        baseY,
        currentY: baseY,
        targetY: baseY,
        currentZ: 0,
        targetZ: 0,
        currentRotX: 0,
        currentRotY: 0,
        currentRotZ: 0,
        speed: 1.8 + idx * 0.22,
        phase: idx * 0.85,
      });

      currentLetterX += charWidth + letterSpacing;
    });

    // =========================================================================
    // 2. SUBTLE FLOATING 3D STARDUST MICRO-PARTICLES (Minimal & Clean)
    // =========================================================================
    const particleCount = isMobile ? 12 : 24;
    const particles = [];
    const sphereGeo = new THREE.SphereGeometry(1, 12, 12);
    disposables.push(sphereGeo);

    const goldColors = [0xffe8c8, 0xd4c3a3, 0xffffff, 0xc9b47d];

    for (let i = 0; i < particleCount; i++) {
      const color = goldColors[i % goldColors.length];
      const pMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.15 + Math.random() * 0.35,
      });
      disposables.push(pMat);

      const pMesh = new THREE.Mesh(sphereGeo, pMat);
      const pScale = 0.05 + Math.random() * 0.09;
      pMesh.scale.setScalar(pScale);

      // Spherical distribution around word
      const rad = 14 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      const baseX = rad * Math.cos(theta) * Math.cos(phi);
      const baseY = rad * Math.sin(phi) * 0.8;
      const baseZ = rad * Math.sin(theta) * Math.cos(phi) * 0.7;

      pMesh.position.set(baseX, baseY, baseZ);
      particleGroup.add(pMesh);

      particles.push({
        mesh: pMesh,
        baseX,
        baseY,
        baseZ,
        speed: 0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        orbitSpeed: (Math.random() - 0.5) * 0.2,
      });
    }

    // --- Interactive Mouse & Cursor Physics ---
    let isInside = false;
    let hoverWeight = 0;
    const mousePos = { x: 0, y: 0 };
    const targetMousePos = { x: 0, y: 0 };

    const handleMouseEnter = () => {
      if (isMobile) return;
      isInside = true;
    };

    const handleMouseMove = (e) => {
      if (isMobile || !isVisible) return;
      isInside = true;
      const rect = parent.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMousePos.x = Math.max(-1, Math.min(1, normX));
      targetMousePos.y = Math.max(-1, Math.min(1, normY));
    };

    const handleMouseLeave = () => {
      isInside = false;
      targetMousePos.x = 0;
      targetMousePos.y = 0;
    };

    // Kinetic Click Impulse Pulse
    let impulseEnergy = 0;
    const handleClick = () => {
      impulseEnergy = 1.0;
    };

    if (!isMobile) {
      parent.addEventListener('mouseenter', handleMouseEnter);
      parent.addEventListener('mousemove', handleMouseMove, { passive: true });
      parent.addEventListener('mouseleave', handleMouseLeave);
      parent.addEventListener('click', handleClick);
    }

    // --- Scroll Parallax Tracking ---
    let scrollParallaxY = 0;
    let scrollParallaxX = 0;
    const handleScroll = () => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const windowH = window.innerHeight;
      const centerDelta = (rect.top + rect.height * 0.5 - windowH * 0.5) / windowH;
      scrollParallaxY = centerDelta * 3.5;
      scrollParallaxX = -centerDelta * 2.0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Resize Handler
    const handleResize = () => {
      if (!mount) return;
      currentW = getWidth();
      currentH = getHeight();
      camera.aspect = currentW / currentH;
      camera.updateProjectionMatrix();
      renderer.setSize(currentW, currentH);
    };
    window.addEventListener('resize', handleResize);

    // Visibility Observer (Stops 100% of RAF loop when not in view to save GPU & battery)
    let isVisible = true;
    let isTabActive = true;
    let animId = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && isTabActive && !animId) {
          startAnimation();
        } else if (!isVisible && animId) {
          stopAnimation();
        }
      },
      { threshold: 0.08 }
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

    // =========================================================================
    // 4. ANIMATION & RENDER LOOP (120fps Silky Physics)
    // =========================================================================
    const clock = new THREE.Clock();

    const render = () => {
      animId = requestAnimationFrame(render);
      const elapsed = clock.getElapsedTime();
      const delta = Math.min(0.04, clock.getDelta());

      // Decay impulse energy smoothly
      if (impulseEnergy > 0.001) {
        impulseEnergy += (0 - impulseEnergy) * 0.08;
      }

      // Smooth mouse interpolation
      if (isInside && !isMobile) {
        hoverWeight += (1 - hoverWeight) * 0.1;
      } else {
        hoverWeight += (0 - hoverWeight) * 0.06;
      }

      mousePos.x += (targetMousePos.x - mousePos.x) * 0.12;
      mousePos.y += (targetMousePos.y - mousePos.y) * 0.12;

      // 1. Dynamic Cursor Light Sweep
      if (cursorLight) {
        if (hoverWeight > 0.02) {
          cursorLight.position.x = mousePos.x * 24;
          cursorLight.position.y = mousePos.y * 16;
          cursorLight.position.z = 14;
          cursorLight.intensity = 4.2 * hoverWeight + impulseEnergy * 6.0;
        } else {
          // Idle floating light sweep
          cursorLight.position.x = Math.sin(elapsed * 1.4) * 16;
          cursorLight.position.y = Math.cos(elapsed * 1.8) * 8;
          cursorLight.position.z = 12;
          cursorLight.intensity = 1.6;
        }
      }

      // 2. Master 3D Perspective Tilt (Fluid Spring Incline)
      const targetRotY = mousePos.x * 0.38 * hoverWeight;
      const targetRotX = -mousePos.y * 0.28 * hoverWeight;
      const breathingY = Math.sin(elapsed * 1.2) * 0.35;
      const breathingZ = Math.cos(elapsed * 0.9) * 0.25;

      masterGroup.rotation.y += (targetRotY - masterGroup.rotation.y) * 0.08;
      masterGroup.rotation.x += (targetRotX - masterGroup.rotation.x) * 0.08;
      masterGroup.position.x += (scrollParallaxX - masterGroup.position.x) * 0.06;
      masterGroup.position.y += (scrollParallaxY + breathingY - masterGroup.position.y) * 0.06;
      masterGroup.position.z = breathingZ;

      // 3. Kinetic Levitation of Letters (Harmonic Floating + Magnetic Cursor Lift)
      letterItems.forEach((item, idx) => {
        // Individual harmonic float wave
        const floatWave = Math.sin(elapsed * item.speed + item.phase) * 0.45;
        const tiltWaveX = Math.sin(elapsed * 1.6 + item.phase) * 0.05;
        const tiltWaveZ = Math.cos(elapsed * 1.4 + item.phase) * 0.04;

        // Proximity to cursor in normalized space
        const letterNormX = item.baseX / (totalWordWidth * 0.5);
        const distToCursor = Math.abs(mousePos.x - letterNormX * 0.6);
        const proximityInfluence = Math.max(0, 1 - distToCursor * 1.2) * hoverWeight;

        const impulseLift = Math.sin(impulseEnergy * Math.PI) * 1.5;

        item.targetY = item.baseY + floatWave + proximityInfluence * 0.7;
        item.targetZ = proximityInfluence * 2.2 + impulseLift;

        item.currentY += (item.targetY - item.currentY) * 0.12;
        item.currentZ += (item.targetZ - item.currentZ) * 0.12;

        item.mesh.position.y = item.currentY;
        item.mesh.position.z = item.currentZ;

        // Interactive tilt toward cursor
        const targetTiltY = (mousePos.x - letterNormX) * 0.2 * hoverWeight;
        const targetTiltX = -mousePos.y * 0.18 * hoverWeight + tiltWaveX;

        item.mesh.rotation.y += (targetTiltY - item.mesh.rotation.y) * 0.1;
        item.mesh.rotation.x += (targetTiltX - item.mesh.rotation.x) * 0.1;
        item.mesh.rotation.z = tiltWaveZ;
      });

      // 4. Subtle Floating 3D Stardust Drift & Magnetic Pull
      particles.forEach((p) => {
        p.phase += delta * p.speed;

        // Subtle magnetic drift toward cursor spotlight
        const pullFactor = hoverWeight * 0.15;
        const targetX = p.baseX + (mousePos.x * 12 - p.baseX) * pullFactor;
        const targetY = p.baseY + (mousePos.y * 8 - p.baseY) * pullFactor + Math.sin(p.phase) * 0.4;
        const targetZ = p.baseZ + Math.cos(p.phase) * 0.5;

        p.mesh.position.x += (targetX - p.mesh.position.x) * 0.05;
        p.mesh.position.y += (targetY - p.mesh.position.y) * 0.05;
        p.mesh.position.z += (targetZ - p.mesh.position.z) * 0.05;

        // Slow orbital rotation
        const currentRot = p.mesh.position.x * p.orbitSpeed * delta;
        p.mesh.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), currentRot * 0.02);
      });

      renderer.render(scene, camera);
    };

    const startAnimation = () => {
      if (!animId) {
        clock.start();
        render();
      }
    };

    const stopAnimation = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
        clock.stop();
      }
    };

    startAnimation();

    // --- Cleanup & Memory Disposal on Unmount ---
    return () => {
      stopAnimation();
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);

      if (!isMobile) {
        parent.removeEventListener('mouseenter', handleMouseEnter);
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
        parent.removeEventListener('click', handleClick);
      }

      disposables.forEach((item) => {
        if (item.dispose) item.dispose();
      });

      if (renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [containerRef]);

  return (
    <div
      ref={mountRef}
      className="relative w-full h-[400px] sm:h-[480px] md:h-[560px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible select-none"
    />
  );
}
