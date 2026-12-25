"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { AboutDetailCard } from "@/components/about/about-detail-card";
import { professionalValues } from "@/content";

function formatArabicNumber(value: number) {
  return String(value).replace(
    /\d/g,
    (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)],
  );
}

export function Values() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const slideRefs = useRef<Array<HTMLLIElement | null>>([]);
  const scrollTimerRef = useRef<number | null>(null);
  const [cardsPerPage, setCardsPerPage] = useState(1);
  const [activePage, setActivePage] = useState(0);
  const pageCount = Math.ceil(professionalValues.length / cardsPerPage);

  const updateCardsPerPage = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstSlide = slideRefs.current[0];
    if (!viewport || !track || !firstSlide) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const slideWidth = firstSlide.getBoundingClientRect().width;
    if (!slideWidth) return;

    const nextCardsPerPage = Math.max(
      1,
      Math.min(
        professionalValues.length,
        Math.floor((viewport.clientWidth + gap) / (slideWidth + gap)),
      ),
    );

    setCardsPerPage((current) =>
      current === nextCardsPerPage ? current : nextCardsPerPage,
    );
  }, []);

  const updateActivePage = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const viewportBounds = viewport.getBoundingClientRect();
    const firstVisibleIndex = slideRefs.current.findIndex((slide) => {
      if (!slide) return false;
      const bounds = slide.getBoundingClientRect();
      return bounds.right > viewportBounds.left && bounds.left < viewportBounds.right;
    });

    if (firstVisibleIndex < 0) return;

    const nextPage = Math.min(
      Math.floor(firstVisibleIndex / cardsPerPage),
      pageCount - 1,
    );
    setActivePage((current) => (current === nextPage ? current : nextPage));
  }, [cardsPerPage, pageCount]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const resizeObserver = new ResizeObserver(updateCardsPerPage);
    resizeObserver.observe(viewport);
    if (trackRef.current) resizeObserver.observe(trackRef.current);
    updateCardsPerPage();

    return () => resizeObserver.disconnect();
  }, [updateCardsPerPage]);

  useEffect(() => {
    updateActivePage();
  }, [cardsPerPage, updateActivePage]);

  useEffect(
    () => () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    },
    [],
  );

  const scrollToPage = (page: number) => {
    const targetPage = Math.max(0, Math.min(page, pageCount - 1));
    const firstSlide = slideRefs.current[targetPage * cardsPerPage];
    if (!firstSlide) return;

    firstSlide.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "nearest",
      inline: "start",
    });
    setActivePage(targetPage);
  };

  const handleScroll = () => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }

    scrollTimerRef.current = window.setTimeout(() => {
      scrollTimerRef.current = null;
      updateActivePage();
    }, 140);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToPage(activePage + 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToPage(activePage - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToPage(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToPage(pageCount - 1);
    }
  };

  return (
    <section
      aria-labelledby="values-title"
      className="bg-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-12 grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              مبادئنا المهنية
            </p>
            <h2
              id="values-title"
              className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
            >
              قيمنا
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-gray sm:text-lg sm:leading-9">
            مبادئ توجه طريقة عملنا وعلاقتنا بالجهات التي نخدمها.
          </p>
        </ScrollReveal>

        <div
          className="valuesCarousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="القيم والمبادئ المهنية"
        >
          <div
            ref={viewportRef}
            className="valuesCarousel__viewport"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
          >
            <ol ref={trackRef} className="valuesCarousel__track">
              {professionalValues.map((value, index) => (
                <li
                  key={value.title}
                  ref={(element) => {
                    slideRefs.current[index] = element;
                  }}
                  className="valuesCarousel__slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`القيمة ${formatArabicNumber(index + 1)} من ${formatArabicNumber(professionalValues.length)}`}
                >
                  <ScrollReveal
                    className="h-full"
                    delayMs={(index % 3) * 70}
                  >
                    <AboutDetailCard
                      title={value.title}
                      details={[value.description]}
                      className="flex h-full min-h-[22rem] flex-col p-5 sm:p-7"
                    >
                      <span className="aboutCardNumber block text-sm font-bold tabular-nums text-gold">
                        {formatArabicNumber(index + 1).padStart(2, "٠")}
                      </span>
                      <span className="mt-4 block text-xl font-bold leading-8 text-navy">
                        {value.title}
                      </span>
                      <span className="mt-3 block text-base leading-8 text-gray">
                        {value.description}
                      </span>
                    </AboutDetailCard>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="valuesCarousel__controls">
            <button
              type="button"
              className="valuesCarousel__arrow"
              aria-label="القيم السابقة"
              onClick={() => scrollToPage(activePage - 1)}
              disabled={activePage === 0}
            >
              <ArrowRight aria-hidden="true" size={20} />
            </button>

            <div className="valuesCarousel__pagination" aria-hidden="true">
              {Array.from({ length: pageCount }, (_, page) => (
                <span
                  key={page}
                  className={`valuesCarousel__indicator${activePage === page ? " valuesCarousel__indicator--active" : ""}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="valuesCarousel__arrow"
              aria-label="القيم التالية"
              onClick={() => scrollToPage(activePage + 1)}
              disabled={activePage >= pageCount - 1}
            >
              <ArrowLeft aria-hidden="true" size={20} />
            </button>
          </div>

          <p
            className="valuesCarousel__status"
            aria-live="polite"
            aria-atomic="true"
          >
            المجموعة {formatArabicNumber(activePage + 1)} من {formatArabicNumber(pageCount)}
          </p>
        </div>
      </Container>
    </section>
  );
}
