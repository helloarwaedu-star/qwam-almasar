import {
  BookOpen,
  Building2,
  Network,
  Sparkles,
  Layers3,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import {
  professionalPartnershipPrinciples,
  professionalPartnershipsIntroduction,
  professionalPartnershipsSubtitle,
} from "@/content";

const partnershipIcons = [Building2, BookOpen, Layers3, Sparkles] as const;

function PrincipleColumn({
  items,
  startIndex,
}: {
  items: typeof professionalPartnershipPrinciples;
  startIndex: number;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      {items.map((principle, index) => {
        const Icon = partnershipIcons[startIndex + index];

        return (
          <ScrollReveal key={principle.title} delayMs={index * 80}>
            <article className="group h-full min-h-48 rounded-2xl border border-navy/10 bg-off-white p-5 shadow-[0_2px_5px_rgba(10,51,87,0.03),0_10px_24px_rgba(10,51,87,0.05)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-turquoise/40 hover:shadow-[0_4px_9px_rgba(10,51,87,0.05),0_18px_34px_rgba(10,51,87,0.1)] motion-reduce:transform-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-navy/10 bg-white text-navy transition-[background-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-turquoise/30 group-hover:bg-navy group-hover:text-white motion-reduce:transform-none motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <Icon aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-5 text-lg font-bold leading-8 text-navy sm:text-xl">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-gray sm:text-base sm:leading-8">
                {principle.description}
              </p>
            </article>
          </ScrollReveal>
        );
      })}
    </div>
  );
}

export function ProfessionalPartnerships() {
  return (
    <section
      aria-labelledby="professional-partnerships-title"
      className="overflow-hidden bg-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-12">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              تعاون وتكامل مهني
            </p>
            <h2
              id="professional-partnerships-title"
              className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
            >
              الشراكات المهنية
            </h2>
          </div>
          <div>
            <p className="text-lg font-semibold leading-8 text-dark-navy sm:text-xl">
              {professionalPartnershipsSubtitle}
            </p>
            <p className="mt-3 max-w-3xl text-base leading-8 text-gray sm:text-lg sm:leading-9">
              {professionalPartnershipsIntroduction}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1fr)] lg:items-center">
          <div className="order-2">
            <PrincipleColumn
              items={professionalPartnershipPrinciples.slice(0, 2)}
              startIndex={0}
            />
          </div>

          <ScrollReveal className="order-1 lg:order-2">
            <div className="relative mx-auto flex aspect-square w-full max-w-[15rem] flex-col items-center justify-center overflow-hidden rounded-full bg-dark-navy p-8 text-center text-white shadow-[0_22px_54px_rgba(10,51,87,0.18)] sm:max-w-[18rem]">
              <span
                aria-hidden="true"
                className="absolute inset-3 rounded-full border border-white/10"
              />
              <span
                aria-hidden="true"
                className="absolute inset-8 rounded-full border border-gold/30"
              />
              <span className="relative inline-flex size-14 items-center justify-center rounded-full border border-turquoise/50 bg-white/5 text-turquoise">
                <Network aria-hidden="true" size={25} />
              </span>
              <p className="relative mt-4 text-xs font-semibold tracking-wide text-gold">
                توجه مستقبلي للتعاون
              </p>
              <p className="relative mt-1 text-lg font-bold leading-8 sm:text-xl">
                تكامل الخبرات
              </p>
            </div>
          </ScrollReveal>

          <div className="order-3">
            <PrincipleColumn
              items={professionalPartnershipPrinciples.slice(2)}
              startIndex={2}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
