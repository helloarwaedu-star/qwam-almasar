"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useState, type PointerEvent } from "react";

interface IntroductionVisualProps {
  description: string;
}

export function IntroductionVisual({
  description,
}: IntroductionVisualProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHoverDismissed, setIsHoverDismissed] = useState(false);
  const isOpen = isExpanded || (isHovered && !isHoverDismissed);

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(true);
      setIsHoverDismissed(false);
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(false);
      setIsHoverDismissed(false);
    }
  };

  const toggleExpanded = () => {
    if (isOpen) {
      setIsExpanded(false);
      setIsHoverDismissed(isHovered);
      return;
    }

    setIsExpanded(true);
    setIsHoverDismissed(false);
  };

  return (
    <div
      className="group relative isolate min-h-[440px] overflow-hidden rounded-xl border border-white/20 bg-dark-navy shadow-[0_18px_44px_rgba(10,51,87,0.22)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_58px_rgba(10,51,87,0.3)] motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[520px] lg:min-h-[600px]"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <Image
        src="/images/home/intro-office.webp"
        alt=""
        fill
        sizes="(min-width: 1280px) 576px, (min-width: 1024px) calc(50vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
        className="object-cover object-center transition-transform duration-[1100ms] ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-[background-color,backdrop-filter] duration-[850ms] motion-reduce:transition-none ${
          isOpen
            ? "bg-dark-navy/35 backdrop-blur-[2px]"
            : "bg-gradient-to-t from-dark-navy/70 via-dark-navy/5 to-transparent"
        }`}
      />
      <div
        className={`absolute z-10 flex flex-col justify-end overflow-hidden border-s-4 border-gold text-white shadow-[0_16px_42px_rgba(5,24,43,0.28)] transition-[inset,background-color,padding] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen
            ? "inset-0 bg-dark-navy/70 p-6 sm:p-8 lg:p-10"
            : "inset-x-4 bottom-4 bg-dark-navy/95 p-6 sm:inset-x-7 sm:bottom-7 sm:p-8 lg:inset-x-8 lg:bottom-8"
        }`}
      >
        <p className="text-2xl font-bold text-white sm:text-3xl">
          مجالات استشارية وإدارية ومالية وتدريبية
        </p>
        <p className="mt-3 text-base leading-7 text-white/80 sm:text-lg">
          للقطاعات الحكومية والخاصة وغير الربحية
        </p>
        <p
          id="intro-image-details"
          aria-hidden={!isOpen}
          className={`max-w-xl overflow-hidden text-base leading-8 text-white/85 transition-[max-height,margin,opacity,transform] duration-[750ms] sm:text-lg ${
            isOpen
              ? "mt-4 max-h-48 translate-y-0 opacity-100 delay-100"
              : "mt-0 max-h-0 translate-y-3 opacity-0"
          } motion-reduce:translate-y-0 motion-reduce:transition-none`}
        >
          {description}
        </p>
        <button
          type="button"
          aria-controls="intro-image-details"
          aria-expanded={isOpen}
          onClick={toggleExpanded}
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-md border border-white/40 bg-white/10 px-4 font-semibold text-white transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy active:translate-y-px motion-reduce:transform-none motion-reduce:transition-none"
        >
          {isOpen ? "عرض أقل" : "اكتشف المزيد"}
          <ArrowLeft
            aria-hidden="true"
            size={17}
            className={`transition-transform duration-300 motion-reduce:transition-none ${
              isOpen ? "rotate-90" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}
