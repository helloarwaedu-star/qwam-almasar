"use client";

import { useEffect, useRef } from "react";

export function FinancialVisualMotion() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let animationFrame = 0;

    const updateMovement = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const bounds = visual.getBoundingClientRect();
        const distance = reducedMotion.matches
          ? 0
          : (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) * 0.012;

        visual.style.setProperty(
          "--financial-drift",
          `${Math.max(-8, Math.min(8, distance))}px`,
        );
      });
    };

    window.addEventListener("scroll", updateMovement, { passive: true });
    window.addEventListener("resize", updateMovement, { passive: true });
    reducedMotion.addEventListener("change", updateMovement);
    updateMovement();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateMovement);
      window.removeEventListener("resize", updateMovement);
      reducedMotion.removeEventListener("change", updateMovement);
    };
  }, []);

  return (
    <div
      ref={visualRef}
      className="financialVisual"
      role="img"
      aria-label="تكوين تجريدي مستوحى من تنظيم السجلات المالية وتحليل البدائل"
    >
      <span className="financialVisualCaption" aria-hidden="true">
        التحليل المالي · الاستثمار
      </span>
      <span className="financialVisualFrame" aria-hidden="true" />
      <span className="financialVisualOrbit financialVisualOrbitOuter" aria-hidden="true" />
      <span className="financialVisualOrbit financialVisualOrbitInner" aria-hidden="true" />
      <svg
        className="financialVisualDrawing"
        viewBox="0 0 640 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M118 156H522M118 214H522M118 272H522M118 330H522M118 388H522"
          stroke="white"
          strokeOpacity=".13"
        />
        <path
          d="M184 112V408M320 112V408M456 112V408"
          stroke="white"
          strokeOpacity=".11"
        />
        <path
          d="M320 157C376.885 157 423 203.115 423 260C423 316.885 376.885 363 320 363C263.115 363 217 316.885 217 260C217 203.115 263.115 157 320 157Z"
          stroke="white"
          strokeOpacity=".48"
        />
        <path
          d="M320 184C361.974 184 396 218.026 396 260C396 301.974 361.974 336 320 336C278.026 336 244 301.974 244 260C244 218.026 278.026 184 320 184Z"
          stroke="#14B8A6"
          strokeOpacity=".72"
          strokeDasharray="4 8"
        />
        <path
          d="M320 208V312M268 260H372M283 223L357 297M357 223L283 297"
          stroke="white"
          strokeOpacity=".22"
        />
        <circle cx="320" cy="260" r="12" fill="#D4AF37" />
        <circle cx="320" cy="260" r="23" stroke="#D4AF37" strokeOpacity=".52" />
      </svg>
      <div className="financialVisualLedger" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <span className="financialVisualSeal" aria-hidden="true">
        <span />
      </span>
    </div>
  );
}
