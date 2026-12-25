"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { AboutDetailCard } from "@/components/about/about-detail-card";
import { strategicGoals, strategicGoalsIntroduction } from "@/content";

export function StrategicGoals() {
  const [showAllGoals, setShowAllGoals] = useState(false);
  const visibleGoals = showAllGoals ? strategicGoals : strategicGoals.slice(0, 6);

  return (
    <section
      aria-labelledby="strategic-goals-title"
      className="bg-off-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
            توجهنا الاستراتيجي
          </p>
          <h2
            id="strategic-goals-title"
            className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
          >
            الأهداف الاستراتيجية
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-gray sm:text-lg sm:leading-9">
            {strategicGoalsIntroduction}
          </p>
        </ScrollReveal>

        <ol
          id="strategic-goals-list"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleGoals.map((goal, index) => (
            <li key={goal.title} className="min-w-0">
              <ScrollReveal delayMs={(index % 3) * 70}>
                <AboutDetailCard
                  title={goal.title}
                  details={[goal.description]}
                  className="flex h-full min-h-44 flex-col gap-5 p-5 sm:min-h-48 sm:p-7"
                >
                  <span className="flex items-start gap-5">
                    <span
                      aria-hidden="true"
                      className="aboutCardNumber pt-1 text-2xl font-light tabular-nums text-gold sm:text-3xl"
                    >
                      {String(index + 1)
                        .padStart(2, "0")
                        .replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])}
                    </span>
                    <span className="text-lg font-semibold leading-8 text-navy sm:text-xl sm:leading-9">
                      {goal.title}
                    </span>
                  </span>
                </AboutDetailCard>
              </ScrollReveal>
            </li>
          ))}
        </ol>

        {strategicGoals.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              aria-expanded={showAllGoals}
              aria-controls="strategic-goals-list"
              onClick={() => setShowAllGoals((isExpanded) => !isExpanded)}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-navy/15 bg-white px-6 font-bold text-navy shadow-[0_8px_24px_rgba(10,51,87,0.07)] transition-[border-color,background-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-turquoise hover:text-turquoise-contrast hover:shadow-[0_12px_28px_rgba(10,51,87,0.11)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 active:translate-y-px motion-reduce:transform-none"
            >
              {showAllGoals ? "عرض الأقل" : "عرض المزيد"}
              <ArrowDown
                aria-hidden="true"
                size={18}
                className={`transition-transform duration-300 motion-reduce:transition-none ${
                  showAllGoals ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
