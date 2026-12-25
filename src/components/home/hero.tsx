"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";

const slides = [
  {
    image: "/images/home/hero-architecture.jpg",
    imageDescription: "عمارة حديثة بخطوط معمارية واضحة",
    headlineLines: ["تحليل دقيق،", "وقرارات", "مدروسة، وحلول", "قابلة للتنفيذ."],
    description:
      "نساعد الجهات على تطوير أدائها وصناعة قرارات أكثر وضوحًا واستدامة.",
  },
  {
    image: "/images/home/hero-office.jpg",
    imageDescription: "بيئة مؤسسية معاصرة",
    headlineLines: ["نحو أداء", "مؤسسي أكثر", "كفاءة واستدامة."],
    description:
      "حلول استشارية وإدارية تدعم التطوير التنظيمي والتميز المؤسسي.",
  },
  {
    image: "/images/home/hero-planning.jpg",
    imageDescription: "مساحة عمل مهنية للتخطيط",
    headlineLines: ["رؤى استراتيجية", "تصنع مسارات", "أفضل للمستقبل."],
    description:
      "من التشخيص والتحليل إلى تصميم الحلول والتنفيذ وقياس الأثر.",
  },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [actionsEntered, setActionsEntered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setHasEntered(true);
        observer.unobserve(section);
      },
      { threshold: 0.1 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const actions = actionsRef.current;
    if (!actions || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActionsEntered(true);
        observer.unobserve(actions);
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(actions);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () =>
      setPrefersReducedMotion(mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () =>
      mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (isHovered || hasFocus || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % slides.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [hasFocus, isHovered, prefersReducedMotion]);

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };
  const revealClass = hasEntered
    ? "translate-y-0 opacity-100"
    : "translate-y-5 opacity-100";
  const actionsRevealClass = actionsEntered
    ? "translate-y-0 opacity-100"
    : "translate-y-8 opacity-100";

  return (
    <section
      ref={sectionRef}
      aria-label="مقدمة قوام المسار"
      aria-roledescription="عرض شرائح"
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-dark-navy text-white tracking-[0.01em] md:min-h-[min(820px,calc(100svh-4rem))]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHasFocus(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          showSlide(activeSlide - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          showSlide(activeSlide + 1);
        }
      }}
    >
      {slides.map((slide, index) => (
        <Image
          key={slide.image}
          aria-hidden="true"
          src={slide.image}
          alt=""
          fill
          sizes="100vw"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : undefined}
          onError={() =>
            console.error(`Failed to load homepage hero image: ${slide.image}`)
          }
          className={`absolute inset-0 z-0 object-cover object-center transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(5,24,43,0.94)_0%,rgba(5,24,43,0.78)_48%,rgba(5,24,43,0.42)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[linear-gradient(0deg,rgba(5,24,43,0.76)_0%,transparent_40%)]"
      />

      <Container className="relative z-10 flex min-h-[680px] flex-col justify-center pb-36 pt-20 md:min-h-[min(820px,calc(100svh-4rem))] md:pb-40">
        <div className="max-w-4xl md:w-[calc(50%+1.75rem)] md:max-w-none lg:w-[calc(50%+2rem)]">
          <p className="mb-6 flex items-center gap-3 text-sm font-semibold tracking-wide text-white/85 sm:text-base">
            <span className="h-px w-10 bg-gold" />
            قوام المسار للاستشارات المالية والإدارية
          </p>
          <h1 className="max-w-4xl text-right text-[36px] font-bold leading-[1.35] tracking-[0.01em] text-white sm:text-[46px] sm:leading-[1.28] md:max-w-none md:text-[4rem] md:leading-[1.45]">
            <span
              className={`block transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none md:hidden ${revealClass}`}
              style={{ transitionDelay: "0ms" }}
            >
              {slides[activeSlide].headlineLines.join(" ")}
            </span>
            {slides[activeSlide].headlineLines.map((line, index) => (
              <span
                key={index}
                className={`hidden whitespace-nowrap transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none md:block ${
                  index === 1 ? "text-gold" : "text-white"
                } ${revealClass}`}
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                {line}
              </span>
            ))}
          </h1>
          <p
            className={`mt-6 max-w-2xl text-right text-lg leading-9 text-white/85 transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-xl sm:leading-10 ${revealClass}`}
            style={{ transitionDelay: "680ms" }}
          >
            {slides[activeSlide].description}
          </p>

          <div
            ref={actionsRef}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <div
              className={`w-full transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:w-auto ${actionsRevealClass}`}
              style={{ transitionDelay: "0ms" }}
            >
              <Link
                href="/services"
                className="group inline-flex min-h-16 w-full items-center justify-center gap-4 rounded-xl border border-gold bg-gold px-9 text-base font-semibold tracking-[0.015em] text-dark-navy shadow-[0_8px_22px_rgba(0,0,0,0.12)] transition-[color,background-image,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#F0D477] hover:bg-[linear-gradient(120deg,#D4AF37_0%,#F0D477_100%)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy active:translate-y-px motion-reduce:transform-none motion-reduce:transition-none sm:w-auto lg:min-h-20 lg:px-12 lg:text-[17px]"
              >
                استكشف خدماتنا
                <ArrowLeft
                  aria-hidden="true"
                  size={21}
                  className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
            <div
              className={`w-full transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:w-auto ${actionsRevealClass}`}
              style={{ transitionDelay: "150ms" }}
            >
              <Link
                href="/contact"
                className="inline-flex min-h-16 w-full items-center justify-center rounded-xl border border-white/65 bg-white/5 px-9 text-base font-semibold tracking-[0.015em] text-white transition-[color,background-image,transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-[linear-gradient(120deg,rgba(255,255,255,0.2)_0%,rgba(20,184,166,0.24)_100%)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy active:translate-y-px motion-reduce:transform-none motion-reduce:transition-none sm:w-auto lg:min-h-20 lg:px-12 lg:text-[17px]"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <Container className="flex items-center justify-center pb-6 sm:justify-end sm:pb-9">
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {slides[activeSlide].imageDescription}
          </p>
          <div
            className="flex items-center gap-2 sm:gap-3"
            role="group"
            aria-label="التنقل بين الشرائح"
          >
            <button
              type="button"
              aria-label="الشريحة السابقة"
              onClick={() => showSlide(activeSlide - 1)}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/55 bg-dark-navy/35 text-white shadow-[0_6px_18px_rgba(0,0,0,0.14)] transition-[background-image,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-turquoise hover:bg-[linear-gradient(135deg,#0A3357_0%,#0F4C81_60%,#14B8A6_100%)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy active:scale-95 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <ArrowRight aria-hidden="true" size={19} />
            </button>
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="اختيار الشريحة"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  aria-label={`انتقل إلى الشريحة ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  onClick={() => showSlide(index)}
                  className="group inline-flex size-11 shrink-0 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                    activeSlide === index
                      ? "w-7 bg-gold"
                      : "w-2 bg-white/65 group-hover:w-4 group-hover:bg-white"
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="الشريحة التالية"
              onClick={() => showSlide(activeSlide + 1)}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/55 bg-dark-navy/35 text-white shadow-[0_6px_18px_rgba(0,0,0,0.14)] transition-[background-image,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-turquoise hover:bg-[linear-gradient(135deg,#0A3357_0%,#0F4C81_60%,#14B8A6_100%)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-navy active:scale-95 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <ArrowLeft aria-hidden="true" size={19} />
            </button>
          </div>
        </Container>
      </div>
    </section>
  );
}
