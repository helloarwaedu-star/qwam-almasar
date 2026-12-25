"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealVariant = "up" | "fade" | "scale";

const observedElements = new WeakMap<Element, string[]>();
let revealObserver: IntersectionObserver | null = null;

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const hiddenClasses =
      variant === "fade"
        ? ["opacity-0"]
        : variant === "scale"
          ? ["opacity-0", "scale-[0.98]"]
          : ["opacity-0", "translate-y-5"];

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            const classes = observedElements.get(entry.target);
            if (!classes) continue;

            if (!entry.isIntersecting) {
              const rect = entry.target.getBoundingClientRect();
              const overlapsViewport =
                rect.bottom > 0 &&
                rect.top < window.innerHeight &&
                rect.right > 0 &&
                rect.left < window.innerWidth;

              if (!overlapsViewport) {
                entry.target.classList.add(...classes);
                continue;
              }
            }

            entry.target.classList.remove(...classes);
            observedElements.delete(entry.target);
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.06, rootMargin: "0px 0px -48px 0px" },
      );
    }

    observedElements.set(element, hiddenClasses);
    revealObserver.observe(element);

    return () => {
      revealObserver?.unobserve(element);
      observedElements.delete(element);
    };
  }, [variant]);

  return (
    <div
      ref={elementRef}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
