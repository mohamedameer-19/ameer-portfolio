import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import scriptFontData from '../assets/fonts/script.typeface.json';

export default function HelloCanvas3D({ onFinished }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;
    const isMobile = window.innerWidth < 768;

    // --- WebGL Renderer ---
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 16);

    // --- Realistic Physical Lighting (Natural Studio, No Golden Glow) ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.6);
    keyLight.position.set(6, 12, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4c3a3, 2.0);
    rimLight.position.set(-8, -6, 6);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfff6e8, 1.4);
    fillLight.position.set(0, -8, 8);
    scene.add(fillLight);

    // --- Realistic Physical Solid Material (Warm Matte Champagne Sand #D4C3A3) ---
    const textMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4c3a3,
      roughness: 0.28,
      metalness: 0.42,
    });

    const letterData = [
      { char: 'h', dropDelay: 0.05 },
      { char: 'e', dropDelay: 0.22 },
      { char: 'l', dropDelay: 0.38 },
      { char: 'l', dropDelay: 0.54 },
      { char: 'o', dropDelay: 0.70 },
    ];

    const mainWordGroup = new THREE.Group();
    scene.add(mainWordGroup);

    const letterItems = [];
    const disposableGeos = [];

    // Construct solid 3D letters immediately from typeface
    const fontLoader = new FontLoader();
    const font = fontLoader.parse(scriptFontData);
    const letterScale = isMobile ? 1.6 : 2.2;
    const letterDepth = isMobile ? 0.35 : 0.48;

    // Generate geometry and measure exact widths for perfect center alignment
    const geos = letterData.map((item) => {
      const geo = new TextGeometry(item.char, {
        font,
        size: letterScale,
        depth: letterDepth,
        curveSegments: 14,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.035,
        bevelSegments: 4,
      });
      geo.computeBoundingBox();
      geo.center(); // Center local pivot for realistic tumbling rotational physics
      disposableGeos.push(geo);
      return geo;
    });

    // Spacing between letters for natural cursive script flow
    const spacing = isMobile ? 0.36 : 0.52;

    let totalWordWidth = 0;
    const widths = geos.map((geo) => {
      const w = geo.boundingBox.max.x - geo.boundingBox.min.x;
      totalWordWidth += w;
      return w;
    });
    totalWordWidth += spacing * (letterData.length - 1);

    // Calculate exact targetX for each letter so the entire composite word is 100% centered at X = 0.0
    let layoutCursorX = -totalWordWidth / 2;

    letterData.forEach((item, idx) => {
      const w = widths[idx];
      const targetX = layoutCursorX + w / 2;
      layoutCursorX += w + spacing;

      const mesh = new THREE.Mesh(geos[idx], textMaterial);

      const letterGroup = new THREE.Group();
      letterGroup.position.set(targetX, 18, 0); // Start high above the screen
      letterGroup.rotation.set(
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 1.5
      );
      letterGroup.visible = false;
      letterGroup.add(mesh);
      mainWordGroup.add(letterGroup);

      letterItems.push({
        group: letterGroup,
        targetX,
        targetY: 0,
        targetZ: 0,
        delay: item.dropDelay,
        isDropped: false,
        // Physics state
        posY: 18,
        velY: 0,
        rotX: letterGroup.rotation.x,
        rotY: letterGroup.rotation.y,
        rotZ: letterGroup.rotation.z,
        landed: false,
      });
    });

    // Mouse tracking for subtle 3D tilt once landed
    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // --- Animation & Physics Loop ---
    const clock = new THREE.Clock();
    let animId = null;
    let sequenceFinished = false;

    const render = () => {
      animId = requestAnimationFrame(render);
      const elapsed = clock.getElapsedTime();

      // Mouse smoothing
      mouse.x += (targetMouse.x - mouse.x) * 0.08;
      mouse.y += (targetMouse.y - mouse.y) * 0.08;

      let allLanded = letterItems.length > 0;

      // Animate individual letter entrance physics
      letterItems.forEach((item) => {
        if (elapsed < item.delay) {
          allLanded = false;
          return;
        }

        if (!item.isDropped) {
          item.isDropped = true;
          item.group.visible = true;
          item.velY = -4; // Initial downward drop velocity
        }

        // Gravity acceleration
        const gravity = -32;
        const dt = 0.016;

        item.velY += gravity * dt;
        item.posY += item.velY * dt;

        // Tumble rotation while falling
        if (!item.landed) {
          item.rotX *= 0.94;
          item.rotY *= 0.94;
          item.rotZ *= 0.94;
        }

        // Floor collision and bounce physics at targetY (0)
        if (item.posY <= item.targetY) {
          item.posY = item.targetY;

          if (Math.abs(item.velY) > 0.8) {
            // Bounce with restitution
            item.velY = -item.velY * 0.42;
          } else {
            // Settled
            item.velY = 0;
            item.landed = true;
            item.rotX += (0 - item.rotX) * 0.2;
            item.rotY += (0 - item.rotY) * 0.2;
            item.rotZ += (0 - item.rotZ) * 0.2;
          }
        }

        if (!item.landed) {
          allLanded = false;
        }

        item.group.position.y = item.posY;
        item.group.rotation.x = item.rotX;
        item.group.rotation.y = item.rotY;
        item.group.rotation.z = item.rotZ;
      });

      // Once all 3D letters have landed: apply subtle breathing float and cursor parallax
      if (allLanded) {
        const floatY = Math.sin(elapsed * 2.2) * 0.12;
        const floatRotZ = Math.sin(elapsed * 1.6) * 0.015;

        mainWordGroup.position.y = floatY;
        mainWordGroup.rotation.y += (mouse.x * 0.22 - mainWordGroup.rotation.y) * 0.08;
        mainWordGroup.rotation.x += (-mouse.y * 0.18 - mainWordGroup.rotation.x) * 0.08;
        mainWordGroup.rotation.z = floatRotZ;

        if (!sequenceFinished && elapsed > 2.3) {
          sequenceFinished = true;
          onFinished?.();
        }
      }

      renderer.render(scene, camera);
    };

    render();

    // Resize
    const handleResize = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      disposableGeos.forEach((g) => g.dispose());
      textMaterial.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [onFinished]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none select-none z-20"
    />
  );
}