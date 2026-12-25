"use client";

import {
  ChartSpline,
  CircleCheckBig,
  Gauge,
  GraduationCap,
  Network,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import {
  valueAddedDimensions,
  valueAddedIntroduction,
  valueAddedSubtitle,
} from "@/content";

const dimensionIcons: LucideIcon[] = [
  SlidersHorizontal,
  Network,
  CircleCheckBig,
  ChartSpline,
  GraduationCap,
  Gauge,
];

export function ValueAdded() {
  return (
    <section
      aria-labelledby="value-added-title"
      className="valueAdded overflow-hidden bg-off-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="valueAdded__header mb-12 grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-12">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              ما يميز تجربتك معنا
            </p>
            <h2
              id="value-added-title"
              className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
            >
              القيمة المضافة
            </h2>
          </div>
          <div>
            <p className="text-lg font-semibold leading-8 text-dark-navy sm:text-xl">
              {valueAddedSubtitle}
            </p>
            <p className="mt-3 max-w-3xl text-base leading-8 text-gray sm:text-lg sm:leading-9">
              {valueAddedIntroduction}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal
          variant="fade"
          className="valueAdded__map"
        >
          <ol className="valueAdded__dimensions">
            {valueAddedDimensions.map((dimension, index) => {
              const Icon = dimensionIcons[index];
              const isEdge =
                index === 0 || index === valueAddedDimensions.length - 1;

              return (
                <li
                  key={dimension.title}
                  className={`valueAdded__item${isEdge ? " valueAdded__item--edge" : ""}`}
                >
                  <article className="valueAdded__dimension">
                    <span
                      aria-hidden="true"
                      className="valueAdded__connector"
                    />
                    <div className="valueAdded__marker">
                      <span className="valueAdded__number">
                        {String(index + 1)
                          .padStart(2, "0")
                          .replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])}
                      </span>
                      <span className="valueAdded__icon">
                        <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
                      </span>
                    </div>
                    <div className="valueAdded__copy">
                      <h3>{dimension.title}</h3>
                      <p>{dimension.description}</p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </ScrollReveal>
      </Container>
    </section>
  );
}
