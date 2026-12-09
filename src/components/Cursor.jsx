import React, { useEffect, useRef } from 'react';

export const Cursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let currentScale = 1.0;
    let targetScale = 1.0;
    let isVisible = false;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        cursor.style.opacity = '1';
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target &&
        target.closest &&
        target.closest('a, button, [role="button"], input, select, textarea, .Item_item__h59_f, .LastLocation_badge, .Projects_card, .PostPreview_container')
      ) {
        targetScale = 1.25;
      } else {
        targetScale = 1.0;
      }
    };

    const onMouseLeaveDoc = () => {
      isVisible = false;
      cursor.style.opacity = '0';
    };

    const onMouseEnterDoc = () => {
      isVisible = true;
      cursor.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseleave', onMouseLeaveDoc);
    document.addEventListener('mouseenter', onMouseEnterDoc);

    const updateLoop = () => {
      // Smooth, responsive lerp tracking
      currentX += (mouseX - currentX) * 0.25;
      currentY += (mouseY - currentY) * 0.25;
      currentScale += (targetScale - currentScale) * 0.15;

      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;

      rafId = requestAnimationFrame(updateLoop);
    };

    rafId = requestAnimationFrame(updateLoop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeaveDoc);
      document.removeEventListener('mouseenter', onMouseEnterDoc);
    };
  }, []); // Empty dependency array ensures loop never resets or glitches on hover!

  return (
    <div
      ref={cursorRef}
      className="cursor-light-orb"
      style={{
        opacity: 0,
        pointerEvents: 'none'
      }}
    >
      {/* Outer Atmospheric Aura */}
      <div className="cursor-light-aura" />
      {/* Left Chromatic Fringe (Warm Red / Orange) */}
      <div className="cursor-light-fringe-left" />
      {/* Right Chromatic Fringe (Electric Cyan / Blue) */}
      <div className="cursor-light-fringe-right" />
      {/* Crisp White Luminous Core */}
      <div className="cursor-light-core" />
    </div>
  );
};
