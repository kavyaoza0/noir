import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [exactPos, setExactPos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Check if device is touch or prefers reduced motion
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouchDevice || prefersReducedMotion) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setExactPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const customCursorEl = target.closest<HTMLElement>('[data-cursor]');
      const interactive = target.closest('a, button, [role="button"], input, select, textarea');

      if (customCursorEl) {
        const mode = customCursorEl.getAttribute('data-cursor');
        if (mode === 'drag3d') setCursorText('ROTATE');
        else if (mode === 'scrub') setCursorText('SCRUB');
        else if (mode === 'view') setCursorText('VIEW');
        else if (mode === 'explore') setCursorText('EXPLORE');
        else setCursorText(mode?.toUpperCase() || '');
        setIsHovered(true);
      } else if (interactive) {
        setCursorText('');
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  // Smooth cursor trailing with spring-damped lerp
  useEffect(() => {
    if (isTouch) return;
    let animationFrameId: number;

    const render = () => {
      setPos((prev) => ({
        x: prev.x + (exactPos.x - prev.x) * 0.22,
        y: prev.y + (exactPos.y - prev.y) * 0.22,
      }));
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [exactPos, isTouch]);

  if (isTouch || !isVisible) return null;

  return (
    <>
      {/* Precision Instant Center Dot */}
      <div
        className="fixed pointer-events-none z-50 rounded-full bg-white transition-opacity duration-150"
        style={{
          left: `${exactPos.x}px`,
          top: `${exactPos.y}px`,
          transform: 'translate(-50%, -50%)',
          width: isHovered ? '4px' : '4px',
          height: isHovered ? '4px' : '4px',
          opacity: isHovered ? 0 : 0.9,
        }}
        aria-hidden="true"
      />

      {/* Trailing Outer Ring / Badge */}
      <div
        className="fixed pointer-events-none z-50 transition-opacity duration-300"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: `translate(-50%, -50%) scale(${isMouseDown ? 0.9 : 1})`,
        }}
        aria-hidden="true"
      >
        <div
          className={`flex items-center justify-center rounded-full transition-all duration-200 ${
            isHovered
              ? cursorText
                ? 'w-16 h-16 bg-[#d6ff38] text-black shadow-xl shadow-[#d6ff38]/20 scale-100 font-bold'
                : 'w-10 h-10 bg-white/15 backdrop-blur-sm border border-white/40 ring-2 ring-white/10 scale-100'
              : 'w-7 h-7 border border-white/30 rounded-full scale-100'
          }`}
        >
          {cursorText && (
            <span className="text-[10px] font-mono tracking-widest font-extrabold uppercase select-none">
              {cursorText}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
