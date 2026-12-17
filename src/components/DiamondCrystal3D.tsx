import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface DiamondCrystal3DProps {
  activeTab: 'carat' | 'color' | 'clarity' | 'cut';
}

export function DiamondCrystal3D({ activeTab }: DiamondCrystal3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackStatic, setFallbackStatic] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setFallbackStatic(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallbackStatic(true);
      return;
    }

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 340;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.6;

    const geometry = new THREE.IcosahedronGeometry(1.38, 0);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      flatShading: true,
      roughness: 0.14,
      metalness: 0.72,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const wireframe = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({ color: 0xf7f0ed, transparent: true, opacity: 0.42 })
    );
    mesh.add(wireframe);

    const lightA = new THREE.PointLight(0xeef6ff, 2.4, 22);
    const lightB = new THREE.PointLight(0xdfb7a6, 2.2, 22);
    const ambient = new THREE.AmbientLight(0xffffff, 0.28);
    scene.add(lightA, lightB, ambient);

    let mx = 0;
    let my = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mx = (e.clientX - rect.left) / rect.width - 0.5;
      my = (e.clientY - rect.top) / rect.height - 0.5;
    };
    container.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || 340;
      const h = container.clientHeight || 340;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const targetSpeed = activeTab === 'cut' ? 0.55 : activeTab === 'color' ? 0.4 : 0.32;

    const animate = (ms: number) => {
      const t = ms / 1000;
      lightA.position.set(Math.cos(t * 0.9) * 3.8, 1.4, Math.sin(t * 0.9) * 3.8);
      lightB.position.set(Math.cos(t * 0.9 + Math.PI) * 3.8, -1.4, Math.sin(t * 0.9 + Math.PI) * 3.8);
      mesh.rotation.y = t * targetSpeed + mx * 0.65;
      mesh.rotation.x = t * 0.16 + my * 0.45;
      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeTab]);

  if (fallbackStatic) {
    return (
      <div
        data-testid="crystal-3d-fallback"
        className="flex h-[320px] w-full flex-col items-center justify-center border border-[var(--line)] bg-[#000000] p-6 text-center"
      >
        <svg viewBox="0 0 120 100" className="h-28 w-28 text-[#dfb7a6]" fill="none" stroke="currentColor" strokeWidth="1.2">
          <polygon points="30,15 90,15 110,40 60,92 10,40" />
          <polyline points="10,40 110,40" />
          <polyline points="30,15 45,40 60,92 75,40 90,15" />
          <polyline points="45,40 60,15 75,40" />
        </svg>
        <p className="font-editorial mt-3 text-[10px] uppercase tracking-[0.24em] text-[#baaca6]">
          Геометрия огранки 4C
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="crystal-3d-canvas"
      className="h-[320px] w-full cursor-grab border border-[var(--line)] bg-[radial-gradient(circle_at_50%_45%,rgba(223,183,166,0.12),#000000_72%)]"
      aria-label="Интерактивный 3D-кристалл с гранями"
    />
  );
}
