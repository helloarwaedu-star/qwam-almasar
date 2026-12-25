"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { useState, type ReactNode } from "react";

interface ImageDisclosureProps {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  count: string;
  children: ReactNode;
}

export function ImageDisclosure({
  id,
  title,
  eyebrow,
  description,
  imageSrc,
  imageAlt,
  count,
  children,
}: ImageDisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);
  const headingId = `${id}-heading`;
  const panelId = `${id}-items`;

  return (
    <div className="min-w-0">
      <article
        aria-labelledby={headingId}
        className="group relative isolate aspect-square w-full overflow-hidden rounded-2xl border border-white/30 bg-dark-navy text-white shadow-[0_16px_38px_rgba(10,51,87,0.2)] transition-[border-color,box-shadow,translate] duration-500 hover:border-gold/60 hover:shadow-[0_26px_52px_rgba(10,51,87,0.28)] [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:hover:-translate-y-1 motion-reduce:translate-none motion-reduce:transition-none sm:aspect-[16/10]"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 1280px) 596px, (min-width: 1024px) calc(50vw - 44px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          className="object-cover transition-[scale] duration-700 ease-out [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:group-hover:scale-[1.04] motion-reduce:scale-100 motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-dark-navy/95 via-dark-navy/45 to-dark-navy/10"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-5 h-px bg-white/35 sm:inset-x-7 sm:top-7"
        />
        <div className="absolute inset-x-5 bottom-5 z-10 sm:inset-x-8 sm:bottom-8">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="text-sm font-bold tracking-wide text-gold">
              {eyebrow}
            </p>
            <span className="text-xs font-semibold tracking-widest text-white/75">
              {count}
            </span>
          </div>
          <h3
            id={headingId}
            className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
          >
            {title}
          </h3>
          <p className="mt-3 max-w-lg text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
            {description}
          </p>
          <button
            type="button"
            aria-controls={panelId}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-lg border border-white/55 bg-white/[0.08] px-5 font-semibold text-white backdrop-blur-sm transition-[background-color,border-color,color] duration-300 hover:border-gold hover:bg-gold hover:text-dark-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy active:bg-gold motion-reduce:transition-none"
          >
            {isOpen ? "عرض أقل" : "اعرف المزيد"}
            <ArrowDown
              aria-hidden="true"
              size={18}
              className={`transition-[rotate] duration-300 motion-reduce:transition-none ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </article>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headingId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border border-t-0 border-navy/10 bg-white p-3 sm:p-5">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
