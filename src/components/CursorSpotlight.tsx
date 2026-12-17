import { useEffect, useRef } from 'react';

export function CursorSpotlight() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduced || coarse) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }
    };

    const onLeave = () => {
      visible = false;
      if (outerRef.current) outerRef.current.style.opacity = '0';
      if (innerRef.current) innerRef.current.style.opacity = '0';
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      if (visible && outerRef.current && innerRef.current) {
        outerRef.current.style.opacity = '1';
        outerRef.current.style.transform = `translate3d(${currentX - 210}px, ${currentY - 210}px, 0)`;
        innerRef.current.style.opacity = '1';
        innerRef.current.style.transform = `translate3d(${targetX - 38}px, ${targetY - 38}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 h-[420px] w-[420px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          transform: 'translate3d(-999px, -999px, 0)',
          background:
            'radial-gradient(circle, rgba(223, 183, 166, 0.13) 0%, rgba(220, 234, 255, 0.06) 36%, transparent 68%)',
          mixBlendMode: 'screen',
        }}
      />
      <div
        ref={innerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 h-[76px] w-[76px] rounded-full opacity-0 transition-opacity duration-200"
        style={{
          transform: 'translate3d(-999px, -999px, 0)',
          background:
            'radial-gradient(circle, rgba(255, 248, 244, 0.24) 0%, rgba(223, 183, 166, 0.11) 46%, transparent 72%)',
          mixBlendMode: 'screen',
        }}
      />
    </>
  );
}
