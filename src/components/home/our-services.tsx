"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  GraduationCap,
  LayoutDashboard,
  Search,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import {
  administrativeConsulting,
  digitalTransformation,
  organizationalDevelopment,
  qualityAndExcellence,
  studiesAndResearch,
  trainingAndDevelopment,
} from "@/content";

const serviceSectors: {
  service: { title: string; services: string[] };
  Icon: LucideIcon;
  image: string;
}[] = [
  {
    service: administrativeConsulting,
    Icon: LayoutDashboard,
    image: "/images/home/training-strategy.webp",
  },
  {
    service: organizationalDevelopment,
    Icon: Users,
    image: "/images/home/training-hr.webp",
  },
  {
    service: trainingAndDevelopment,
    Icon: GraduationCap,
    image: "/images/home/training-leadership.webp",
  },
  {
    service: studiesAndResearch,
    Icon: Search,
    image: "/images/home/training-finance.webp",
  },
  {
    service: digitalTransformation,
    Icon: Cpu,
    image: "/images/home/training-projects.webp",
  },
  {
    service: qualityAndExcellence,
    Icon: ShieldCheck,
    image: "/images/home/training-quality.webp",
  },
];

const gapRem = 1.5;

export function OurServices() {
  const [visibleCards, setVisibleCards] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const maxIndex = Math.max(0, serviceSectors.length - visibleCards);
  const pageCount = Math.ceil(serviceSectors.length / visibleCards);

  useEffect(() => {
    const updateVisibleCards = () => {
      const count = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
      setVisibleCards(count);
      setActiveIndex((current) =>
        Math.min(
          Math.floor(current / count) * count,
          serviceSectors.length - count,
        ),
      );
    };

    const frameId = window.requestAnimationFrame(updateVisibleCards);
    window.addEventListener("resize", updateVisibleCards);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  const showNext = () => {
    setActiveIndex((current) => Math.min(current + visibleCards, maxIndex));
  };
  const showPrevious = () => {
    setActiveIndex((current) => Math.max(current - visibleCards, 0));
  };

  return (
    <section
      id="services-title"
      aria-labelledby="services-heading"
      className="overflow-hidden bg-off-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-navy">
              مجالات خبرتنا
            </p>
            <h2
              id="services-heading"
              className="text-[32px] font-bold leading-tight text-navy sm:text-[40px] lg:text-[44px]"
            >
              خدمات تصنع فرقًا في المسار
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-gray">
            نصمم الحلول الاستشارية وفق احتياجات كل جهة وطبيعة القطاع، ضمن
            مجالات الإدارة والمالية والتطوير والتدريب والدراسات.
          </p>
        </ScrollReveal>

        <div
          className="overflow-hidden"
          dir="rtl"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const startX = touchStartX.current;
            const endX = event.changedTouches[0]?.clientX;
            if (startX === null || endX === undefined) return;
            const distance = endX - startX;
            if (Math.abs(distance) < 48) return;
            if (distance > 0) showNext();
            else showPrevious();
            touchStartX.current = null;
          }}
          aria-roledescription="عرض شرائح"
          aria-label="خدمات قوام المسار"
        >
          <div
            className="flex w-full gap-6 transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(calc(${(activeIndex * 100) / visibleCards}% + ${(activeIndex * gapRem) / visibleCards}rem))`,
            }}
          >
            {serviceSectors.map(({ service, Icon, image }, index) => (
              <article
                key={service.title}
                aria-label={`${service.title}، العنصر ${index + 1} من ${serviceSectors.length}`}
                className="group relative h-[390px] shrink-0 overflow-hidden rounded-xl border border-white/20 bg-navy shadow-[0_16px_38px_rgba(10,51,87,0.2)] transition-[box-shadow,transform] duration-700 hover:-translate-y-1 hover:shadow-[0_26px_58px_rgba(10,51,87,0.3)] motion-reduce:transform-none motion-reduce:transition-none sm:h-[430px]"
                style={{
                  flexBasis:
                    visibleCards === 3
                      ? "calc((100% - 3rem) / 3)"
                      : visibleCards === 2
                        ? "calc((100% - 1.5rem) / 2)"
                        : "100%",
                }}
              >
                <Link
                  href="/services"
                  aria-label={`استكشف خدمة ${service.title}`}
                  className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-gold"
                />
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 389px, (min-width: 1024px) calc(33.333vw - 38px), (min-width: 640px) calc(50vw - 36px), calc(100vw - 32px)"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-dark-navy/75 via-dark-navy/15 to-dark-navy/10 transition-colors duration-[850ms] group-hover:from-dark-navy/95 group-hover:via-dark-navy/85 group-hover:to-dark-navy/75 motion-reduce:transition-none"
                />
                <div className="absolute inset-x-3 bottom-3 z-[1] max-h-full border border-white/70 bg-white/95 p-5 text-right text-navy shadow-[0_12px_35px_rgba(5,24,43,0.16)] backdrop-blur-sm transition-[inset,max-height,background-color,color] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:inset-x-4 [@media(hover:hover)]:bottom-4 [@media(hover:hover)]:max-h-[205px] [@media(hover:hover)]:p-6 [@media(hover:hover)]:group-hover:inset-x-0 [@media(hover:hover)]:group-hover:bottom-0 [@media(hover:hover)]:group-hover:max-h-[430px] [@media(hover:hover)]:group-hover:bg-dark-navy/95 [@media(hover:hover)]:group-hover:text-white [@media(hover:hover)]:group-focus-within:inset-x-0 [@media(hover:hover)]:group-focus-within:bottom-0 [@media(hover:hover)]:group-focus-within:max-h-[430px] [@media(hover:hover)]:group-focus-within:bg-dark-navy/95 [@media(hover:hover)]:group-focus-within:text-white motion-reduce:transition-none">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs font-bold tracking-[0.12em] text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      aria-hidden="true"
                      size={28}
                      strokeWidth={1.7}
                      className="shrink-0 text-turquoise-contrast transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-turquoise group-focus-within:text-turquoise motion-reduce:transition-none"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug sm:text-2xl">
                    {service.title}
                  </h3>
                  <ul className="mt-4 space-y-2 text-base leading-7 text-gray [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:overflow-hidden [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:transition-[max-height,opacity,transform,color] [@media(hover:hover)]:duration-[750ms] [@media(hover:hover)]:group-hover:max-h-48 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:text-white/85 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:max-h-48 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:text-white/85 [@media(hover:hover)]:group-focus-within:opacity-100 motion-reduce:transition-none">
                    {service.services.slice(0, 3).map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-3 size-1.5 shrink-0 bg-gold"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors group-hover:text-gold md:group-hover:text-gold md:group-focus-within:text-gold">
                    استكشف الخدمة
                    <ArrowLeft aria-hidden="true" size={16} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3" aria-label="التنقل بين الخدمات">
            <button
              type="button"
              aria-label="الخدمات السابقة"
              onClick={showPrevious}
              disabled={activeIndex === 0}
              className="inline-flex size-12 items-center justify-center rounded-lg border border-navy/20 text-navy transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <ArrowRight aria-hidden="true" size={20} />
            </button>
            <div className="flex items-center gap-2" role="group" aria-label="مؤشر الخدمات">
              {Array.from({ length: pageCount }, (_, page) => {
                const pageIndex = Math.min(page * visibleCards, maxIndex);
                return (
                  <button
                    key={page}
                    type="button"
                    aria-label={`عرض مجموعة الخدمات ${page + 1}`}
                    aria-current={Math.floor(activeIndex / visibleCards) === page}
                    onClick={() => setActiveIndex(pageIndex)}
                    className="group inline-flex size-11 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                  >
                    <span
                      aria-hidden="true"
                      className={`block transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                        Math.floor(activeIndex / visibleCards) === page
                          ? "h-1.5 w-7 rounded-full bg-gold"
                          : "size-2 rounded-full bg-navy/30 group-hover:bg-turquoise"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              aria-label="الخدمات التالية"
              onClick={showNext}
              disabled={activeIndex >= maxIndex}
              className="inline-flex size-12 items-center justify-center rounded-lg border border-navy/20 text-navy transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <ArrowLeft aria-hidden="true" size={20} />
            </button>
          </div>

          <Link
            href="/services"
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border border-navy bg-navy px-7 font-semibold text-white shadow-[0_8px_22px_rgba(10,51,87,0.2)] transition-[background-color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-dark-navy hover:bg-dark-navy hover:shadow-[0_14px_30px_rgba(10,51,87,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none"
          >
            استكشف جميع الخدمات
            <ArrowLeft
              aria-hidden="true"
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
