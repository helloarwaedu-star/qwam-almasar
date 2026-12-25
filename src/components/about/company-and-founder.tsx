import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { AboutDetailCard } from "@/components/about/about-detail-card";
import {
  aboutCompanyDetails,
  aboutCompanyIntroduction,
  companyInfo,
  founderProfile,
} from "@/content";

export function CompanyAndFounder() {
  return (
    <>
      <section
        id="company-introduction"
        aria-labelledby="company-introduction-title"
        className="bg-white py-20 sm:py-28"
      >
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
          <ScrollReveal>
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              عن قوام المسار
            </p>
            <h2
              id="company-introduction-title"
              className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
            >
              خبرة في فهم التحديات، ومنهجية في صناعة الحلول
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray sm:text-lg sm:leading-9">
              {aboutCompanyIntroduction}
            </p>
          </ScrollReveal>

          <ScrollReveal
            variant="fade"
          >
            <AboutDetailCard
              title={companyInfo.name}
              details={aboutCompanyDetails}
              className="aboutInteractivePanel relative flex min-h-72 flex-col items-start justify-end bg-white p-7 sm:min-h-96 sm:p-10"
            >
              <span
                aria-hidden="true"
                className="absolute -left-16 -top-20 size-72 rounded-full border border-navy/10 sm:size-96"
              />
              <span
                aria-hidden="true"
                className="absolute -left-5 -top-9 size-56 rounded-full border border-gold/40 sm:size-72"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-1 w-2/3 bg-turquoise"
              />
              <span className="relative max-w-sm border-s-2 border-gold ps-5 text-lg font-semibold leading-8 text-navy sm:text-xl">
                {companyInfo.shortName}
                <span className="mt-2 block text-sm font-normal leading-7 text-gray">
                  للاستشارات المالية والإدارية
                </span>
              </span>
            </AboutDetailCard>
          </ScrollReveal>
        </Container>
      </section>

      <section
        aria-labelledby="founder-title"
        className="overflow-hidden bg-off-white py-20 sm:py-28"
      >
        <Container>
          <ScrollReveal className="mb-12 max-w-3xl">
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              قيادة وخبرة مهنية
            </p>
            <h2
              id="founder-title"
              className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
            >
              المؤسس والمدير العام
            </h2>
          </ScrollReveal>

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <ScrollReveal variant="fade">
              <AboutDetailCard
                title={companyInfo.founder}
                details={founderProfile.detailedBiography}
                className="aboutFounderPortrait relative isolate flex min-h-[360px] flex-col items-center justify-end overflow-hidden rounded-2xl border border-navy/10 bg-white p-0 text-center sm:min-h-[480px]"
              >
                <Image
                  src="/images/founder.jpeg"
                  alt={`صورة ${companyInfo.founder}`}
                  fill
                  sizes="(min-width: 1280px) 464px, (min-width: 1024px) calc(40vw - 48px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                  className="object-cover object-[50%_28%]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-dark-navy/90 via-dark-navy/10 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-5 border border-dashed border-white/35 sm:inset-8"
                />
                <span
                  aria-hidden="true"
                  className="aboutPortraitOrnament absolute -left-20 -top-20 size-64 rounded-full border border-gold/40"
                />
                <span
                  aria-hidden="true"
                  className="aboutPortraitOrnament absolute -bottom-24 -right-16 size-72 rounded-full border border-turquoise/30"
                />
                <span className="absolute bottom-16 left-0 right-0 z-10 px-6 text-white">
                  <span className="block text-xl font-bold sm:text-2xl">
                    {companyInfo.founder}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white/85">
                    {companyInfo.founderTitle}
                  </span>
                </span>
              </AboutDetailCard>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <div className="flex h-full flex-col justify-center">
                <p className="text-sm font-semibold text-turquoise-contrast">
                  {companyInfo.founderTitle}
                </p>
                <h3 className="mt-2 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                  {companyInfo.founder}
                </h3>
                <p className="mt-3 text-base font-semibold leading-8 text-gray">
                  {founderProfile.specialization}
                </p>
                <AboutDetailCard
                  title="الخبرة المهنية"
                  details={founderProfile.detailedBiography}
                  className="aboutExperienceBadge mt-5 flex w-full flex-col items-start gap-3 px-4 py-3"
                >
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-3xl font-bold text-navy">
                      أكثر من 14
                    </span>
                    <span className="text-sm leading-6 text-gray">
                      عامًا من الخبرة المهنية
                    </span>
                  </span>
                </AboutDetailCard>
                <div className="mt-5 space-y-4">
                  {founderProfile.shortBiography.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-8 text-gray"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <details className="group mt-7 border-t border-navy/15 pt-5">
                  <summary className="aboutFounderBioToggle flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md font-semibold text-navy hover:text-turquoise-contrast marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy [&::-webkit-details-marker]:hidden">
                    السيرة المهنية التفصيلية
                    <ArrowDown
                      aria-hidden="true"
                      size={18}
                      className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <div className="mt-4 space-y-4">
                    {founderProfile.detailedBiography.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-base leading-8 text-gray"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </details>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </>
  );
}
