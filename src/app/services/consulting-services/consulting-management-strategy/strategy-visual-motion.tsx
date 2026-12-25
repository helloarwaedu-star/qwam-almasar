"use client";

import { useEffect, useRef } from "react";

export function StrategyVisualMotion() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let animationFrame = 0;

    const updateParallax = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        if (reducedMotion.matches) {
          visual.style.setProperty("--strategy-parallax", "0px");
          return;
        }

        const bounds = visual.getBoundingClientRect();
        const offset =
          (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) * 0.018;
        visual.style.setProperty(
          "--strategy-parallax",
          `${Math.max(-10, Math.min(10, offset))}px`,
        );
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax, { passive: true });
    reducedMotion.addEventListener("change", updateParallax);
    updateParallax();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      reducedMotion.removeEventListener("change", updateParallax);
    };
  }, []);

  return (
    <div
      ref={visualRef}
      className="strategyVisual"
      role="img"
      aria-label="رسم تجريدي يوضح ترابط التخطيط والتحليل والأداء والتطوير المؤسسي"
    >
      <span className="strategyVisualGrid" aria-hidden="true" />
      <span className="strategyVisualRing strategyVisualRingOuter" aria-hidden="true" />
      <span className="strategyVisualRing strategyVisualRingInner" aria-hidden="true" />
      <svg
        className="strategyVisualDiagram"
        viewBox="0 0 640 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M118 398H522M148 398V298L252 340V245L356 285V184L460 224V126"
          stroke="white"
          strokeOpacity=".58"
          strokeWidth="2"
        />
        <path
          d="M148 298H252M252 245H356M356 184H460"
          stroke="#14B8A6"
          strokeOpacity=".78"
          strokeWidth="1.5"
          strokeDasharray="5 9"
        />
        <path
          d="M116 423H524"
          stroke="white"
          strokeOpacity=".2"
          strokeWidth="1"
        />
        <circle cx="148" cy="298" r="7" fill="#D4AF37" />
        <circle cx="252" cy="245" r="7" fill="#14B8A6" />
        <circle cx="356" cy="184" r="7" fill="#D4AF37" />
        <circle cx="460" cy="126" r="8" fill="white" />
        <circle
          cx="460"
          cy="126"
          r="20"
          stroke="white"
          strokeOpacity=".3"
        />
        <path
          d="M320 84V153M285 118H355"
          stroke="white"
          strokeOpacity=".16"
          strokeWidth="1"
        />
        <rect
          x="110"
          y="452"
          width="104"
          height="28"
          stroke="white"
          strokeOpacity=".24"
        />
        <rect
          x="268"
          y="452"
          width="104"
          height="28"
          stroke="#14B8A6"
          strokeOpacity=".48"
        />
        <rect
          x="426"
          y="452"
          width="104"
          height="28"
          stroke="#D4AF37"
          strokeOpacity=".55"
        />
      </svg>
      <span className="strategyVisualMarker" aria-hidden="true">
        <span />
      </span>
      <span className="strategyVisualIndex" aria-hidden="true">
        ٠١
      </span>
    </div>
  );
}
