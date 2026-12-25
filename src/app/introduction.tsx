import Link from "next/link";
import { ArrowLeft, Eye, Send } from "lucide-react";
import { Container } from "@/components/ui/container";
import { IntroductionVisual } from "@/components/home/introduction-visual";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { homeIntroduction, mission, vision } from "@/content";

export function Introduction() {
  return (
    <section
      aria-labelledby="introduction-title"
      className="bg-white py-20 sm:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <ScrollReveal variant="fade">
          <IntroductionVisual description={homeIntroduction} />
        </ScrollReveal>

        <ScrollReveal delayMs={120} className="text-right">
          <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
            عن قوام المسار
          </p>
          <h2
            id="introduction-title"
            className="text-[32px] font-bold leading-tight text-navy sm:text-[40px] lg:text-[44px]"
          >
            من نحن؟
          </h2>
          <p className="mt-6 text-lg leading-9 text-gray">
            {homeIntroduction}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <ScrollReveal delayMs={180}>
              <article className="group h-full overflow-hidden rounded-xl border border-navy/10 border-t-2 border-turquoise bg-off-white p-5 shadow-[0_10px_26px_rgba(10,51,87,0.1)] transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-turquoise/60 hover:shadow-[0_18px_36px_rgba(10,51,87,0.16)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                <Eye
                  aria-hidden="true"
                  className="mb-4 text-navy"
                  size={30}
                  strokeWidth={1.8}
                />
                <h3 className="text-xl font-bold text-navy">رؤيتنا</h3>
                <p className="mt-3 text-base leading-8 text-gray">{vision}</p>
              </article>
            </ScrollReveal>
            <ScrollReveal delayMs={320}>
              <article className="group h-full overflow-hidden rounded-xl border border-navy/10 border-t-2 border-gold bg-off-white p-5 shadow-[0_10px_26px_rgba(10,51,87,0.1)] transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_36px_rgba(10,51,87,0.16)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                <Send
                  aria-hidden="true"
                  className="mb-4 text-navy"
                  size={30}
                  strokeWidth={1.8}
                />
                <h3 className="text-xl font-bold text-navy">رسالتنا</h3>
                <p className="mt-3 text-base leading-8 text-gray">{mission}</p>
              </article>
            </ScrollReveal>
          </div>

          <Link
            href="/about"
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-navy bg-white px-5 py-3 font-semibold text-navy shadow-[0_6px_18px_rgba(10,51,87,0.12)] transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-turquoise hover:bg-off-white hover:text-navy hover:shadow-[0_12px_26px_rgba(10,51,87,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none"
          >
            تعرّف علينا
            <ArrowLeft
              aria-hidden="true"
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </ScrollReveal>
      </Container>
    </section>
  );
}
