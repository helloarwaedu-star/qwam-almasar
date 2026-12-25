import {
  Award,
  Handshake,
  HeartHandshake,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { homeValues } from "@/content";

const cardNumberFormatter = new Intl.NumberFormat("ar-SA", {
  minimumIntegerDigits: 2,
  useGrouping: false,
});

const valueIcons: LucideIcon[] = [
  Award,
  ShieldCheck,
  RefreshCw,
  Handshake,
  HeartHandshake,
];

export function WhyQawam() {
  const [featuredValue, ...supportingValues] = homeValues;
  const FeaturedIcon = valueIcons[0];

  return (
    <section
      aria-labelledby="why-qawam-title"
      className="relative isolate overflow-hidden bg-off-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-12 grid gap-7 lg:mb-16 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              قيمنا في كل شراكة
            </p>
            <h2
              id="why-qawam-title"
              className="max-w-2xl text-[32px] font-bold leading-tight text-navy sm:text-[40px] lg:text-[48px]"
            >
              لماذا قوام المسار؟
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-9 text-gray lg:justify-self-start">
            نحرص على تقديم قيمة مضافة من خلال فهم احتياجات الجهات، وتصميم حلول
            عملية تراعي طبيعة كل مؤسسة ونطاق العمل المتفق عليه.
          </p>
        </ScrollReveal>

        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
          {featuredValue && (
            <ScrollReveal
              variant="fade"
              className="group relative isolate flex min-h-[360px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-dark-navy p-7 text-white shadow-[0_16px_38px_rgba(10,51,87,0.2)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_58px_rgba(10,51,87,0.28)] motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[420px] sm:p-10 lg:min-h-[500px] lg:p-12"
            >
              <span
                aria-hidden="true"
                className="absolute -left-20 -top-24 -z-10 size-80 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="absolute -left-5 -top-10 -z-10 size-52 rounded-full border border-turquoise/20"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-px w-0 bg-gold transition-[width] duration-700 group-hover:w-full motion-reduce:transition-none"
              />

              <div className="flex items-start justify-between gap-6">
                <span className="text-sm font-bold tracking-widest text-white/65">
                  ركيزة أساسية
                </span>
                <FeaturedIcon
                  aria-hidden="true"
                  className="text-gold transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none"
                  size={30}
                  strokeWidth={1.6}
                />
              </div>

              <div className="relative mt-14 max-w-2xl sm:mt-20">
                <span
                  aria-hidden="true"
                  className="mb-4 block text-5xl font-semibold leading-none text-turquoise/70 sm:text-6xl"
                >
                  ٠١
                </span>
                <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
                  {featuredValue.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
                  {featuredValue.description}
                </p>
              </div>
            </ScrollReveal>
          )}

          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-8 right-[17px] top-8 w-px bg-navy/15 sm:right-[21px]"
            />
            <div className="divide-y divide-navy/15">
              {supportingValues.map((item, index) => {
                const Icon = valueIcons[index + 1];

                return (
                  <ScrollReveal
                    key={item.title}
                    delayMs={index * 100}
                    variant={index % 2 === 0 ? "up" : "fade"}
                  >
                    <article className="group relative flex min-h-[126px] items-start gap-5 py-5 pr-1 sm:min-h-[136px] sm:gap-6 sm:py-6">
                      <span className="relative z-10 mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-off-white text-navy transition-[background-color,border-color,color,transform] duration-300 group-hover:scale-105 group-hover:border-gold group-hover:bg-gold group-hover:text-dark-navy motion-reduce:transform-none motion-reduce:transition-none sm:size-11">
                        <Icon
                          aria-hidden="true"
                          size={20}
                          strokeWidth={1.7}
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-lg font-bold leading-snug text-navy transition-colors duration-300 group-hover:text-turquoise-contrast sm:text-xl">
                            {item.title}
                          </h3>
                          <span className="text-sm font-bold tracking-widest text-gold">
                            {cardNumberFormatter.format(index + 2)}
                          </span>
                        </div>
                        <p className="mt-2 text-base leading-7 text-gray sm:leading-8">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
