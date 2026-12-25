import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { organizationalDevelopmentSpecialty } from "@/content";
import "./organizational-development.css";

export const metadata: Metadata = {
  title:
    "خدمات التطوير التنظيمي والموارد البشرية | قوام المسار للاستشارات المالية والإدارية",
  description: organizationalDevelopmentSpecialty.introduction,
};

function OrganizationalDevelopmentVisual() {
  return (
    <div
      role="img"
      aria-label={organizationalDevelopmentSpecialty.title}
      className="organizationalDevelopmentVisual relative isolate flex min-h-[18rem] items-center justify-center overflow-hidden sm:min-h-[22rem] lg:min-h-[28rem]"
    >
      <span aria-hidden="true" className="odVisualGrid absolute inset-0" />
      <span aria-hidden="true" className="odVisualOrbit odVisualOrbitOuter absolute" />
      <span aria-hidden="true" className="odVisualOrbit odVisualOrbitInner absolute" />
      <svg
        aria-hidden="true"
        viewBox="0 0 640 420"
        className="odStructureDiagram absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M320 99V163M154 163H486M154 163V222M320 163V222M486 163V222" stroke="#0F4C81" strokeOpacity=".38" strokeWidth="2" />
        <path d="M154 281V331M320 281V331M486 281V331" stroke="#14B8A6" strokeOpacity=".45" strokeWidth="2" />
        <rect x="261" y="52" width="118" height="48" rx="4" fill="white" stroke="#0F4C81" strokeOpacity=".25" />
        <rect x="95" y="222" width="118" height="59" rx="4" fill="white" stroke="#14B8A6" strokeOpacity=".45" />
        <rect x="261" y="222" width="118" height="59" rx="4" fill="white" stroke="#D4AF37" strokeOpacity=".65" />
        <rect x="427" y="222" width="118" height="59" rx="4" fill="white" stroke="#0F4C81" strokeOpacity=".25" />
        <rect x="112" y="331" width="84" height="34" rx="3" fill="#0F4C81" fillOpacity=".08" />
        <rect x="278" y="331" width="84" height="34" rx="3" fill="#14B8A6" fillOpacity=".10" />
        <rect x="444" y="331" width="84" height="34" rx="3" fill="#D4AF37" fillOpacity=".12" />
        <circle cx="320" cy="76" r="4" fill="#D4AF37" />
        <circle cx="154" cy="251" r="4" fill="#14B8A6" />
        <circle cx="320" cy="251" r="4" fill="#D4AF37" />
        <circle cx="486" cy="251" r="4" fill="#0F4C81" />
      </svg>
      <span aria-hidden="true" className="odVisualAccent odVisualAccentOne absolute" />
      <span aria-hidden="true" className="odVisualAccent odVisualAccentTwo absolute" />
    </div>
  );
}

export default function OrganizationalDevelopmentPage() {
  const specialty = organizationalDevelopmentSpecialty;
  const { services, servicesHeading, closingParagraph } = specialty;

  if (!services || !servicesHeading || !closingParagraph) {
    throw new Error(
      "The organizational development specialty is missing required content.",
    );
  }

  return (
    <div className="organizational-development-page flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          aria-labelledby="organizational-development-title"
          className="odHero relative overflow-hidden bg-[#F9FAFB] py-10 sm:py-14 lg:py-16"
        >
          <Container>
            <nav aria-label="مسار التنقل" className="mb-9 sm:mb-12">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-gray">
                <li>
                  <Link
                    href="/services"
                    className="rounded-sm font-semibold text-navy transition-colors hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                  >
                    الخدمات
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gray/45">
                  /
                </li>
                <li aria-current="page" className="font-medium text-gray">
                  {specialty.title}
                </li>
              </ol>
            </nav>

            <div className="grid items-center gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <ScrollReveal className="max-w-3xl">
                <p className="mb-5 flex items-center gap-3 text-sm font-bold tracking-wide text-turquoise-contrast">
                  <span aria-hidden="true" className="h-px w-9 bg-gold" />
                  التخصص الأول
                </p>
                <h1
                  id="organizational-development-title"
                  className="max-w-3xl text-[clamp(2.4rem,5.2vw,4.75rem)] font-bold leading-[1.2] tracking-tight text-navy"
                >
                  {specialty.title}
                </h1>
                <p className="mt-6 max-w-3xl text-base leading-8 text-gray sm:mt-8 sm:text-lg sm:leading-9">
                  {specialty.introduction}
                </p>
              </ScrollReveal>

              <ScrollReveal variant="fade" delayMs={100}>
                <OrganizationalDevelopmentVisual />
              </ScrollReveal>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="organizational-development-services-title"
          className="odServicesSection relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
        >
          <Container>
            <ScrollReveal className="mb-10 max-w-3xl sm:mb-14">
              <h2
                id="organizational-development-services-title"
                className="max-w-3xl text-2xl font-bold leading-9 text-navy sm:text-3xl sm:leading-10 lg:text-4xl"
              >
                {servicesHeading}
              </h2>
            </ScrollReveal>

            <ol className="odServiceList grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:gap-6">
              {services.map((service, index) => (
                <li
                  key={service.slug}
                  className={`odServiceItem odServiceItem${index + 1} min-w-0`}
                >
                  <ScrollReveal
                    className="h-full"
                    delayMs={(index % 2) * 70}
                    variant={index === 0 ? "scale" : "up"}
                  >
                    <article className="odServicePanel group relative flex h-full flex-col overflow-hidden rounded-xl border border-navy/10 bg-white p-5 sm:p-7 lg:p-8">
                      <div className="mb-6 flex items-start justify-between gap-5">
                        <span
                          aria-hidden="true"
                          className="odServiceNumber inline-flex size-11 shrink-0 items-center justify-center border border-gold/45 bg-[#FCFBF7] text-sm font-bold tabular-nums text-navy"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          aria-hidden="true"
                          className="odServiceRule mt-5 h-px flex-1 bg-navy/10"
                        />
                      </div>
                      <h3 className="max-w-xl text-xl font-bold leading-8 text-navy sm:text-2xl sm:leading-9">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-base leading-8 text-gray sm:leading-9">
                        {service.description}
                      </p>
                    </article>
                  </ScrollReveal>
                </li>
              ))}
            </ol>

            <ScrollReveal variant="fade">
              <aside className="odClosingStatement relative mt-12 overflow-hidden border-y border-navy/10 bg-[#F9FAFB] px-6 py-8 sm:mt-16 sm:px-10 sm:py-11 lg:px-14">
                <span aria-hidden="true" className="odClosingAccent" />
                <span aria-hidden="true" className="odClosingOrbit" />
                <p className="relative max-w-5xl text-lg font-medium leading-9 text-navy sm:text-xl sm:leading-10">
                  {closingParagraph}
                </p>
              </aside>
            </ScrollReveal>

            <div className="mt-10 sm:mt-12">
              <Link
                href="/services"
                className="group inline-flex min-h-12 items-center gap-3 rounded-sm border-b border-navy/25 pb-2 font-bold text-navy transition-colors hover:border-turquoise hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4"
              >
                العودة إلى الخدمات
                <ArrowLeft
                  aria-hidden="true"
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
