'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import styles from './CosmicCanvas.module.scss';

function createStarTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(220, 196, 255, 0.72)');
  grad.addColorStop(0.62, 'rgba(139, 53, 255, 0.18)');
  grad.addColorStop(1, 'rgba(5, 5, 8, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function CosmicCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 280 : 720;
    const trailCount = isMobile ? 48 : 110;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 12;

    const starTexture = createStarTexture();

    // 1. Drifting Starfield Layer
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starBaseZ = new Float32Array(starCount);

    const palette = [
      new THREE.Color('#F5F3FA'),
      new THREE.Color('#C9A5FF'),
      new THREE.Color('#8B35FF'),
      new THREE.Color('#C5CAD5'),
      new THREE.Color('#E5A34D'),
    ];

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 32;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 24;
      const z = (Math.random() - 0.5) * 18;
      starPositions[i3 + 2] = z;
      starBaseZ[i] = z;

      // Keep gold subtle (~8% of stars), majority silver/lavender/white
      const roll = Math.random();
      const color =
        roll < 0.08
          ? palette[4]
          : roll < 0.34
            ? palette[1]
            : roll < 0.55
              ? palette[2]
              : roll < 0.8
                ? palette[3]
                : palette[0];

      starColors[i3] = color.r;
      starColors[i3 + 1] = color.g;
      starColors[i3 + 2] = color.b;
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: isMobile ? 0.22 : 0.24,
      map: starTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 2. Mira-inspired Interactive Responsive Particle Field
    const trailGeo = new THREE.BufferGeometry();
    const trailPos = new Float32Array(trailCount * 3);
    const trailVel = new Float32Array(trailCount * 3);
    const trailColors = new Float32Array(trailCount * 3);
    const trailHome = new Float32Array(trailCount * 3);

    for (let i = 0; i < trailCount; i++) {
      const i3 = i * 3;
      const angle = (i / trailCount) * Math.PI * 2;
      const radius = 2.2 + Math.random() * 6.5;
      const hx = Math.cos(angle) * radius * 1.4;
      const hy = Math.sin(angle) * radius * 0.85;
      const hz = (Math.random() - 0.5) * 3;

      trailPos[i3] = hx;
      trailPos[i3 + 1] = hy;
      trailPos[i3 + 2] = hz;
      trailHome[i3] = hx;
      trailHome[i3 + 1] = hy;
      trailHome[i3 + 2] = hz;

      const c = i % 7 === 0 ? palette[4] : i % 2 === 0 ? palette[1] : palette[2];
      trailColors[i3] = c.r;
      trailColors[i3 + 1] = c.g;
      trailColors[i3 + 2] = c.b;
    }

    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
    trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));

    const trailMat = new THREE.PointsMaterial({
      size: isMobile ? 0.34 : 0.42,
      map: starTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const trailField = new THREE.Points(trailGeo, trailMat);
    scene.add(trailField);

    // Pointer & Scroll state
    const pointer = { x: 0, y: 0, active: false };
    const smoothPointer = { x: 0, y: 0 };
    let scrollY = window.scrollY;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.x = nx * 9.5;
      pointer.y = ny * 5.8;
      pointer.active = true;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.06;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.06;

      // Subtle parallax camera motion from scroll + pointer
      const scrollOffset = (scrollY / Math.max(1, document.body.scrollHeight)) * 2.2;
      camera.position.x = smoothPointer.x * 0.05;
      camera.position.y = -scrollOffset + smoothPointer.y * 0.05;
      camera.lookAt(0, -scrollOffset * 0.45, 0);

      // Slow orbital star drift
      starField.rotation.z = elapsed * 0.012;
      starField.rotation.y = smoothPointer.x * 0.008;

      // Attraction/swirl physics for interactive particle layer
      const posArr = trailGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < trailCount; i++) {
        const i3 = i * 3;
        const px = posArr[i3];
        const py = posArr[i3 + 1];

        // Gentle orbital home drift
        const orbitAngle = elapsed * 0.14 + i * 0.09;
        const targetX = trailHome[i3] + Math.cos(orbitAngle) * 0.45;
        const targetY = trailHome[i3 + 1] + Math.sin(orbitAngle) * 0.35;

        // Spring toward home
        trailVel[i3] += (targetX - px) * 0.006;
        trailVel[i3 + 1] += (targetY - py) * 0.006;

        // Pointer attraction + subtle tangential swirl
        if (pointer.active) {
          const dx = smoothPointer.x - px;
          const dy = smoothPointer.y - py;
          const distSq = dx * dx + dy * dy;
          if (distSq < 26 && distSq > 0.08) {
            const force = (1 - distSq / 26) * 0.018;
            trailVel[i3] += dx * force - dy * force * 0.55;
            trailVel[i3 + 1] += dy * force + dx * force * 0.55;
          }
        }

        trailVel[i3] *= 0.92;
        trailVel[i3 + 1] *= 0.92;

        posArr[i3] += trailVel[i3];
        posArr[i3 + 1] += trailVel[i3 + 1];
      }
      trailGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      starGeo.dispose();
      starMat.dispose();
      trailGeo.dispose();
      trailMat.dispose();
      starTexture?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`${styles.canvasLayer} ${fallbackMode ? styles.fallbackStars : ''}`}
      aria-hidden="true"
    />
  );
}
