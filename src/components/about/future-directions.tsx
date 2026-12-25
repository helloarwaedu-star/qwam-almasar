import { BarChart3, Cpu, Leaf, UsersRound } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import {
  futureDirections,
  futureDirectionsIntroduction,
  futureDirectionsSubtitle,
} from "@/content";

const directionIcons = [UsersRound, Cpu, BarChart3, Leaf] as const;

export function FutureDirections() {
  return (
    <section
      aria-labelledby="future-directions-title"
      className="relative isolate overflow-hidden bg-dark-navy py-20 text-white sm:py-28"
    >
      <Image
        src="/images/future-directions-bg.jpeg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        quality={75}
        loading="lazy"
        className="pointer-events-none absolute inset-0 z-0 object-cover object-[74%_center] sm:object-[68%_center] lg:object-[62%_center]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-dark-navy/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-l from-dark-navy/70 via-dark-navy/58 to-dark-navy/78"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-dark-navy/55 via-transparent to-dark-navy/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute end-0 -top-48 z-20 size-[30rem] rounded-full border border-white/10 sm:size-[42rem]"
      >
        <span className="absolute inset-8 rounded-full border border-turquoise/15" />
        <span className="absolute inset-20 rounded-full border border-gold/15" />
      </div>

      <Container className="relative z-30">
        <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-14">
          <ScrollReveal>
            <p className="mb-4 text-sm font-bold tracking-wide text-gold">
              آفاق التطوير
            </p>
            <h2
              id="future-directions-title"
              className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            >
              التوجهات المستقبلية
            </h2>
            <p className="mt-4 text-lg font-semibold leading-8 text-turquoise sm:text-xl">
              {futureDirectionsSubtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <p className="max-w-3xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
              {futureDirectionsIntroduction}
            </p>
          </ScrollReveal>
        </div>

        <ol className="relative mt-14 grid gap-5 before:absolute before:inset-y-6 before:start-5 before:w-px before:bg-gradient-to-b before:from-gold/70 before:to-turquoise/20 before:content-[''] sm:grid-cols-2 sm:before:hidden lg:grid-cols-4 lg:before:block lg:before:inset-y-auto lg:before:start-8 lg:before:end-8 lg:before:top-10 lg:before:h-px lg:before:w-auto lg:before:bg-gradient-to-r">
          {futureDirections.map((direction, index) => {
            const Icon = directionIcons[index];

            return (
              <li key={direction.title} className="relative z-10 min-w-0">
                <ScrollReveal delayMs={(index % 4) * 80}>
                  <article className="group relative h-full min-h-56 rounded-2xl border border-white/20 bg-dark-navy/75 p-5 ps-16 shadow-[0_12px_36px_rgba(0,0,0,0.2)] backdrop-blur-md transition-[border-color,background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-turquoise/65 hover:bg-dark-navy/85 hover:shadow-[0_18px_42px_rgba(0,0,0,0.28)] motion-reduce:transform-none motion-reduce:transition-none sm:min-h-60 sm:p-6 sm:ps-16 lg:min-h-[25rem] lg:p-6 lg:pt-20">
                    <span
                      aria-hidden="true"
                      className="absolute start-0 top-5 inline-flex size-12 items-center justify-center rounded-full border border-gold/70 bg-dark-navy text-sm font-bold tabular-nums text-gold shadow-[0_0_0_6px_rgba(10,51,87,0.8)] transition-[background-color,color,transform] duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-dark-navy motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:top-4"
                    >
                      {String(index + 1)
                        .padStart(2, "0")
                        .replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])}
                    </span>
                    <Icon
                      aria-hidden="true"
                      size={22}
                      className="text-turquoise transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                    />
                    <h3 className="mt-5 text-lg font-bold leading-8 text-white sm:text-xl">
                      {direction.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                      {direction.description}
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-5 bottom-0 h-px origin-right scale-x-0 bg-gradient-to-l from-turquoise/70 to-transparent transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-0"
                    />
                  </article>
                </ScrollReveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
