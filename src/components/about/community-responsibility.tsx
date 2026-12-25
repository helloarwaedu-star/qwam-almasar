import {
  BookOpen,
  Handshake,
  Lightbulb,
  Sprout,
  UsersRound,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import {
  communityResponsibilityIntroduction,
  communityResponsibilityPrinciples,
  communityResponsibilitySubtitle,
} from "@/content";

const responsibilityIcons = [
  Handshake,
  UsersRound,
  BookOpen,
  Lightbulb,
  Sprout,
] as const;

export function CommunityResponsibility() {
  return (
    <section
      aria-labelledby="community-responsibility-title"
      className="bg-off-white py-20 sm:py-28"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-12">
          <ScrollReveal className="h-full">
            <div className="relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white shadow-[0_18px_48px_rgba(10,51,87,0.14)] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full border border-white/10"
              >
                <span className="absolute inset-7 rounded-full border border-turquoise/20" />
                <span className="absolute inset-16 rounded-full border border-gold/20" />
              </div>

              <p className="relative text-sm font-bold tracking-wide text-gold">
                التزام مؤسسي
              </p>
              <h2
                id="community-responsibility-title"
                className="relative mt-4 text-3xl font-bold leading-tight sm:text-4xl"
              >
                المسؤولية المجتمعية
              </h2>
              <p className="relative mt-4 text-lg font-semibold leading-8 text-turquoise sm:text-xl">
                {communityResponsibilitySubtitle}
              </p>
              <p className="relative mt-5 text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
                {communityResponsibilityIntroduction}
              </p>

              <div
                aria-hidden="true"
                className="relative mt-auto flex items-center gap-4 pt-10"
              >
                <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-white/5 text-gold transition-transform duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100">
                  <Handshake size={23} />
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-gold/70 to-white/10" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="flex items-center">
            <ul className="w-full divide-y divide-navy/10 rounded-2xl border border-navy/8 bg-white p-2 shadow-[0_12px_34px_rgba(10,51,87,0.06)] sm:p-4">
              {communityResponsibilityPrinciples.map((principle, index) => {
                const Icon = responsibilityIcons[index];

                return (
                  <li
                    key={principle.title}
                    className="group flex gap-4 rounded-xl p-4 transition-[background-color,padding] duration-300 hover:bg-off-white sm:gap-5 sm:p-5 motion-reduce:transition-none"
                  >
                    <span className="mt-1 inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy transition-[background-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:bg-turquoise group-hover:text-white motion-reduce:transform-none motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-lg font-bold leading-8 text-navy">
                        {principle.title}
                      </span>
                      <span className="mt-1 block text-sm leading-7 text-gray sm:text-base sm:leading-8">
                        {principle.description}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
