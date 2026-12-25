import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Landmark,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import {
  organizationalDevelopmentSpecialty,
  consultingServicesSpecialty,
  qualificationConsultingFinancingSpecialty,
  trainingSpecialty,
} from "@/content";

function formatArabicNumber(value: number) {
  return new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(value);
}

export function ServicesOverview() {
  return (
    <section
      id="main-services"
      aria-labelledby="main-services-title"
      className="overflow-hidden bg-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-10 max-w-3xl sm:mb-14">
          <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
            مجالات الخبرة
          </p>
          <h2
            id="main-services-title"
            className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
          >
            التخصصات الرئيسية
          </h2>
        </ScrollReveal>

        <div className="grid gap-6">
          <ScrollReveal variant="fade">
            <Link
              href="/services/organizational-development"
              aria-label={`استكشف ${organizationalDevelopmentSpecialty.title}`}
              className="servicesSectorLink servicesOrganizationalCard group grid min-h-[21rem] overflow-hidden rounded-[1.5rem] border border-navy/[0.09] bg-off-white shadow-[0_12px_32px_rgba(10,51,87,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4 sm:min-h-[23rem] lg:grid-cols-[8rem_minmax(0,1fr)_20rem]"
            >
              <div className="hidden items-center justify-center border-e border-navy/[0.08] bg-white/70 lg:flex">
                <span className="servicesIndexRail text-sm font-bold tracking-[0.28em] text-navy/45">
                  التخصص الأول
                </span>
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <span className="mb-6 inline-flex size-12 items-center justify-center rounded-full border border-turquoise/25 bg-white text-turquoise-contrast">
                    <Building2 aria-hidden="true" size={23} strokeWidth={1.7} />
                  </span>
                  <h3 className="max-w-2xl text-2xl font-bold leading-tight text-navy sm:text-3xl lg:text-4xl">
                    {organizationalDevelopmentSpecialty.title}
                  </h3>
                  <p className="mt-5 max-w-3xl text-base leading-8 text-gray sm:text-lg sm:leading-9">
                    {organizationalDevelopmentSpecialty.introduction}
                  </p>
                </div>
                <span className="mt-8 inline-flex min-h-11 items-center gap-3 self-start border-b border-turquoise/35 pb-2 font-bold text-navy">
                  استكشف التخصص
                  <ArrowLeft
                    aria-hidden="true"
                    size={18}
                    className="servicesSectorArrow text-turquoise-contrast"
                  />
                </span>
              </div>
              <div
                aria-hidden="true"
                className="relative hidden overflow-hidden border-s border-navy/[0.08] lg:block"
              >
                <div className="absolute inset-[14%] rounded-full border border-navy/10" />
                <div className="absolute inset-[27%] rounded-full border border-gold/30" />
                <div className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-[1.25rem] border border-turquoise/25 bg-white shadow-[0_16px_35px_rgba(10,51,87,0.08)]" />
                <span className="absolute left-1/2 top-1/2 h-px w-[42%] -translate-x-1/2 bg-turquoise/35" />
                <span className="absolute left-1/2 top-1/2 h-[42%] w-px -translate-y-1/2 bg-turquoise/25" />
              </div>
            </Link>
          </ScrollReveal>

          <ScrollReveal variant="fade" delayMs={70}>
            <Link
              href="/services/training"
              aria-label={`استكشف ${trainingSpecialty.title}`}
              className="servicesSectorLink servicesTrainingCard group grid min-h-[21rem] overflow-hidden rounded-[1.5rem] border border-dark-navy/20 bg-dark-navy text-white shadow-[0_16px_38px_rgba(10,51,87,0.16)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/70 focus-visible:ring-offset-4 sm:min-h-[23rem] lg:grid-cols-[20rem_minmax(0,1fr)_8rem]"
            >
              <div
                aria-hidden="true"
                className="relative hidden overflow-hidden border-e border-white/10 lg:block"
              >
                <div className="absolute inset-8 border border-white/10" />
                <div className="absolute -left-16 top-1/2 size-64 -translate-y-1/2 rounded-full border border-turquoise/30" />
                <div className="absolute left-12 top-1/2 size-28 -translate-y-1/2 rounded-full border border-gold/35" />
                <span className="absolute left-24 top-1/2 size-3 -translate-y-1/2 rounded-full bg-gold" />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <span className="mb-6 inline-flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-gold">
                    <GraduationCap aria-hidden="true" size={23} strokeWidth={1.7} />
                  </span>
                  <h3 className="max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                    {trainingSpecialty.title}
                  </h3>
                  <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
                    {trainingSpecialty.introduction}
                  </p>
                </div>
                <span className="mt-8 inline-flex min-h-11 items-center gap-3 self-start border-b border-gold/55 pb-2 font-bold text-white">
                  استكشف التخصص
                  <ArrowLeft
                    aria-hidden="true"
                    size={18}
                    className="servicesSectorArrow text-gold"
                  />
                </span>
              </div>
              <div className="hidden items-center justify-center border-s border-white/10 lg:flex">
                <span className="servicesIndexRail text-sm font-bold tracking-[0.28em] text-white/45">
                  التخصص الثاني
                </span>
              </div>
            </Link>
          </ScrollReveal>

          <ScrollReveal variant="fade" delayMs={140}>
            <Link
              href="/services/qualification-consulting-financing"
              aria-label={`استكشف ${qualificationConsultingFinancingSpecialty.title}`}
              className="servicesSectorLink group grid min-h-[24rem] overflow-hidden rounded-[1.5rem] border border-gold/25 bg-[#FCFBF7] shadow-[0_12px_32px_rgba(10,51,87,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4 sm:min-h-[26rem] lg:grid-cols-[8rem_minmax(0,1fr)_21rem]"
            >
              <div className="hidden items-center justify-center border-e border-navy/[0.08] bg-white/60 lg:flex">
                <span className="servicesIndexRail text-sm font-bold tracking-[0.28em] text-navy/45">
                  التخصص الثالث
                </span>
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <span className="mb-6 inline-flex size-12 items-center justify-center rounded-full border border-gold/35 bg-white text-gold">
                    <Landmark aria-hidden="true" size={23} strokeWidth={1.7} />
                  </span>
                  <h3 className="max-w-2xl text-2xl font-bold leading-tight text-navy sm:text-3xl lg:text-4xl">
                    {qualificationConsultingFinancingSpecialty.title}
                  </h3>
                </div>
                <span className="mt-8 inline-flex min-h-11 items-center gap-3 self-start border-b border-gold/55 pb-2 font-bold text-navy">
                  استكشف التخصص
                  <ArrowLeft
                    aria-hidden="true"
                    size={18}
                    className="servicesSectorArrow text-gold"
                  />
                </span>
              </div>
              <div
                aria-hidden="true"
                className="relative hidden overflow-hidden border-s border-navy/[0.08] lg:block"
              >
                <div className="absolute inset-7 border border-navy/[0.08]">
                  {qualificationConsultingFinancingSpecialty.categories?.map(
                    (category, index) => (
                      <span
                        key={category.id}
                        className="absolute inset-x-5 border-b border-navy/[0.08] px-3 py-3 text-xs font-bold leading-5 text-navy/55"
                        style={{ top: `${8 + index * 22}%` }}
                      >
                        {formatArabicNumber(index + 1).padStart(2, "٠")} —{" "}
                        {category.title}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </Link>
          </ScrollReveal>

          <ScrollReveal variant="fade" delayMs={210}>
            <Link
              href="/services/consulting-services"
              aria-label={`استكشف ${consultingServicesSpecialty.title}`}
              className="servicesSectorLink servicesConsultingCard group grid min-h-[24rem] overflow-hidden rounded-[1.5rem] border border-turquoise/20 bg-[#F4F8F8] shadow-[0_12px_32px_rgba(10,51,87,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4 sm:min-h-[26rem] lg:grid-cols-[21rem_minmax(0,1fr)_8rem]"
            >
              <div
                aria-hidden="true"
                className="relative hidden overflow-hidden border-e border-navy/[0.08] lg:block"
              >
                <div className="absolute inset-8 border border-navy/[0.08]" />
                <div className="absolute inset-[18%] rounded-full border border-turquoise/20" />
                <div className="absolute inset-[31%] rounded-full border border-gold/35" />
                <div className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy/10 bg-white/80" />
                {consultingServicesSpecialty.subspecialties?.map(
                  (sector, index) => (
                    <span
                      key={sector.id}
                      className="absolute size-2 rounded-full bg-turquoise shadow-[0_0_0_5px_rgba(20,184,166,0.10)]"
                      style={{
                        top: `${18 + index * 19}%`,
                        left: `${24 + (index % 2) * 50}%`,
                      }}
                    />
                  ),
                )}
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <span className="mb-6 inline-flex size-12 items-center justify-center rounded-full border border-turquoise/25 bg-white text-navy">
                    <BriefcaseBusiness
                      aria-hidden="true"
                      size={23}
                      strokeWidth={1.7}
                    />
                  </span>
                  <h3 className="max-w-2xl text-2xl font-bold leading-tight text-navy sm:text-3xl lg:text-4xl">
                    {consultingServicesSpecialty.title}
                  </h3>
                  <p className="mt-5 max-w-3xl text-base leading-8 text-gray sm:text-lg sm:leading-9">
                    {consultingServicesSpecialty.introduction
                      .split(/\n\s*\n/)[0]}
                  </p>
                  <ul className="mt-5 grid gap-2 text-sm leading-7 text-navy/75 sm:grid-cols-2">
                    {consultingServicesSpecialty.subspecialties?.map(
                      (sector, index) => (
                        <li key={sector.id} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-turquoise"
                          />
                          <span>
                            {formatArabicNumber(index + 1)}. {sector.title}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
                <span className="mt-8 inline-flex min-h-11 items-center gap-3 self-start border-b border-turquoise/40 pb-2 font-bold text-navy">
                  استكشف التخصص
                  <ArrowLeft
                    aria-hidden="true"
                    size={18}
                    className="servicesSectorArrow text-turquoise-contrast"
                  />
                </span>
              </div>
              <div className="hidden items-center justify-center border-s border-navy/[0.08] bg-white/55 lg:flex">
                <span className="servicesIndexRail text-sm font-bold tracking-[0.28em] text-navy/45">
                  التخصص الرابع
                </span>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
