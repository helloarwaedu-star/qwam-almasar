import {
  CirclePlay,
  ClipboardList,
  Gauge,
  RotateCcw,
  Search,
  Shapes,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { homeMethodology } from "@/content";

const stepNumberFormatter = new Intl.NumberFormat("ar-SA", {
  minimumIntegerDigits: 2,
  useGrouping: false,
});

const steps: { title: string; detail: string; Icon: LucideIcon }[] = [
  {
    title: "الاستكشاف والتشخيص",
    detail: "التحليل الدقيق للواقع",
    Icon: Search,
  },
  {
    title: "التحليل وتحديد الأولويات",
    detail: "منهجية علمية متكاملة",
    Icon: ClipboardList,
  },
  {
    title: "تصميم الحلول",
    detail: "التصميم المشترك للحلول",
    Icon: Shapes,
  },
  {
    title: "التنفيذ والتمكين",
    detail: "التنفيذ المدروس",
    Icon: CirclePlay,
  },
  {
    title: "المتابعة وقياس الأداء",
    detail: "المتابعة والتقييم المستمر",
    Icon: Gauge,
  },
  {
    title: "التقييم والتحسين المستدام",
    detail:
      "تقييم المخرجات ورصد فرص التحسين بما يدعم التطوير المستمر وفق الأهداف والمؤشرات المتفق عليها.",
    Icon: RotateCcw,
  },
];

export function Methodology() {
  return (
    <section
      aria-labelledby="methodology-title"
      className="overflow-hidden bg-off-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-14 max-w-3xl sm:mb-16">
          <p className="mb-4 text-sm font-bold tracking-wide text-navy">
            من الرؤية إلى الأثر
          </p>
          <h2
            id="methodology-title"
            className="text-[32px] font-bold leading-tight text-navy sm:text-[40px] lg:text-[44px]"
          >
            منهجية واضحة في كل خطوة
          </h2>
          <p className="mt-5 text-lg leading-8 text-gray">{homeMethodology}</p>
        </ScrollReveal>

        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-[11px] top-4 w-px bg-navy/15 sm:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-[8.33%] right-[8.33%] top-[23px] hidden h-px bg-navy/15 lg:block"
          />
          <ol className="relative grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {steps.map(({ title, detail, Icon }, index) => (
              <li key={title} className="min-w-0">
                <ScrollReveal
                  delayMs={index * 170}
                  variant="scale"
                  className="duration-[800ms]"
                >
                  <article className="group relative pr-10 sm:pr-0">
                    <span
                      aria-hidden="true"
                      className="absolute right-0 top-2 inline-flex size-6 items-center justify-center rounded-full border border-navy/20 bg-off-white text-navy shadow-[0_4px_12px_rgba(10,51,87,0.1)] transition-[background-color,border-color,box-shadow] duration-500 group-hover:border-gold group-hover:bg-gold group-hover:shadow-[0_8px_18px_rgba(10,51,87,0.16)] sm:static sm:mb-5 sm:size-12 motion-reduce:transition-none"
                    >
                      <Icon
                        className="size-3.5 sm:size-5"
                        aria-hidden="true"
                        strokeWidth={1.7}
                      />
                    </span>
                    <p className="text-xs font-bold tracking-widest text-turquoise-contrast">
                      المرحلة {stepNumberFormatter.format(index + 1)}
                    </p>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-navy transition-colors duration-500 group-hover:text-turquoise-contrast sm:text-xl motion-reduce:transition-none">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gray sm:text-base">
                      {detail}
                    </p>
                    {index < steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-5 right-0 hidden h-px w-8 bg-gold/60 lg:block"
                      />
                    )}
                  </article>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
