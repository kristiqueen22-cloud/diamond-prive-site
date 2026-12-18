import { useEffect, useRef, useState } from 'react';

interface DiamondCrystal3DProps {
  activeTab: 'carat' | 'color' | 'clarity' | 'cut';
}

export function DiamondCrystal3D({ activeTab }: DiamondCrystal3DProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [fallbackStatic, setFallbackStatic] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncReducedMotion = () => setFallbackStatic(mq.matches);
    syncReducedMotion();
    mq.addEventListener('change', syncReducedMotion);
    return () => mq.removeEventListener('change', syncReducedMotion);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || fallbackStatic) return;
    video.playbackRate = activeTab === 'cut' ? 1.15 : activeTab === 'color' ? 0.85 : 1.0;
  }, [activeTab, fallbackStatic]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 10).toFixed(2)),
      ry: Number((nx * 14).toFixed(2)),
    });
  };

  if (fallbackStatic) {
    return (
      <div
        data-testid="crystal-3d-fallback"
        className="flex h-[320px] w-full flex-col items-center justify-center border border-[var(--line)] bg-[#000000] p-4 text-center"
      >
        <img
          src="./images/diamond-4c/diamond-3d-poster.png"
          alt="Бриллиант идеальной огранки 57 граней"
          className="h-56 w-56 object-contain"
        />
        <p className="font-editorial mt-2 text-[10px] uppercase tracking-[0.24em] text-[#baaca6]">
          Идеальная огранка 57 граней
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="crystal-3d-canvas"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative flex h-[320px] w-full cursor-grab items-center justify-center overflow-hidden border border-[var(--line)] bg-[#000000]"
      aria-label="Живое 3D-вращение бриллианта идеальной огранки 57 граней"
    >
      <div
        className="flex h-full w-full items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <video
          ref={videoRef}
          src="./videos/diamond-3d-loop.mp4"
          poster="./images/diamond-4c/diamond-3d-poster.png"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-[296px] w-[296px] object-contain"
        />
      </div>
    </div>
  );
}
