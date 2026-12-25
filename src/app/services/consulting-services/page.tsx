import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { BrandCTA } from "@/components/ui/brand-cta";
import { consultingServicesSpecialty } from "@/content";
import type { ServiceCategory } from "@/content/types";
import "./consulting-services.css";

function formatArabicNumber(value: number) {
  return new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(value);
}

export const metadata: Metadata = {
  title:
    "خدماتنا الاستشارية | قوام المسار للاستشارات المالية والإدارية",
  description: consultingServicesSpecialty.introduction,
};

function ConsultingSector({
  sector,
  index,
}: {
  sector: ServiceCategory;
  index: number;
}) {
  return (
    <article
      id={`consulting-sector-${sector.id}`}
      className={`consultingSector consultingSector${index + 1}`}
      aria-labelledby={`${sector.id}-title`}
    >
      <div className="consultingSectorMeta">
        <span className="consultingSectorNumber" aria-hidden="true">
          {formatArabicNumber(index + 1).padStart(2, "٠")}
        </span>
        <span className="consultingSectorCount">
          <strong>{formatArabicNumber(sector.services.length)}</strong>
          <span>خدمات استشارية</span>
        </span>
      </div>

      <div className="consultingSectorCopy">
        <h3 id={`${sector.id}-title`}>{sector.title}</h3>
        <p>{sector.introduction}</p>
      </div>

      <Link
        href={`/services/consulting-services/${sector.id}`}
        prefetch={false}
        aria-label={`استكشف الخدمات: ${sector.title}`}
        className="consultingSectorLink"
      >
        استكشف الخدمات
        <ArrowLeft aria-hidden="true" size={18} strokeWidth={1.8} />
      </Link>
    </article>
  );
}

function ConsultingDecisionVisual() {
  return (
    <div className="consultingDecisionVisual" aria-hidden="true">
      <div className="consultingDecisionFrame">
        <span className="consultingDecisionOrbit consultingDecisionOrbitOuter" />
        <span className="consultingDecisionOrbit consultingDecisionOrbitInner" />
        <svg
          className="consultingDecisionDiagram"
          viewBox="0 0 560 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M92 344H468M126 344V250L218 294V218L310 263V175L402 220V116"
            stroke="#0F4C81"
            strokeOpacity=".56"
            strokeWidth="2"
          />
          <path
            d="M126 250H218M218 218H310M310 175H402"
            stroke="#14B8A6"
            strokeOpacity=".62"
            strokeWidth="1.5"
            strokeDasharray="4 7"
          />
          <path
            d="M106 365H454"
            stroke="#0F4C81"
            strokeOpacity=".18"
            strokeWidth="1"
          />
          <circle cx="126" cy="250" r="6" fill="#D4AF37" />
          <circle cx="218" cy="218" r="6" fill="#14B8A6" />
          <circle cx="310" cy="175" r="6" fill="#D4AF37" />
          <circle cx="402" cy="116" r="7" fill="#0F4C81" />
          <circle
            cx="402"
            cy="116"
            r="17"
            stroke="#0F4C81"
            strokeOpacity=".24"
          />
          <path
            d="M280 86V148M249 117H311"
            stroke="#0F4C81"
            strokeOpacity=".12"
          />
        </svg>
        <span className="consultingDecisionStamp">
          <span />
        </span>
        <span className="consultingDecisionCorner consultingDecisionCornerTop" />
        <span className="consultingDecisionCorner consultingDecisionCornerBottom" />
      </div>
      <span className="consultingVisualIndex">{formatArabicNumber(4)}</span>
    </div>
  );
}

export default function ConsultingServicesPage() {
  const specialty = consultingServicesSpecialty;
  const sectors = specialty.subspecialties;
  const methodology = specialty.methodology;
  const financialSector = sectors?.find(
    (sector) => sector.id === "consulting-financial-feasibility",
  );
  const expectedOutputs = financialSector?.expectedOutputs;

  if (
    !sectors ||
    sectors.length !== 4 ||
    sectors.some((sector) => !sector.introduction || !sector.services.length) ||
    !expectedOutputs ||
    expectedOutputs.length !== 6 ||
    !methodology ||
    methodology.length !== 5 ||
    !specialty.closingStatement ||
    !specialty.closingTagline
  ) {
    throw new Error("The consulting specialty is missing required content.");
  }

  return (
    <div className="consultingServicesPage flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          className="consultingHero"
          aria-labelledby="consulting-services-title"
        >
          <Container>
            <nav aria-label="مسار التنقل" className="consultingBreadcrumb">
              <ol>
                <li>
                  <Link href="/services">الخدمات</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{specialty.title}</li>
              </ol>
            </nav>

            <div className="consultingHeroLayout">
              <ScrollReveal className="consultingHeroCopy">
                <p className="consultingEyebrow">
                  <span aria-hidden="true">{formatArabicNumber(4)}</span>
                  التخصص الاستشاري
                </p>
                <h1 id="consulting-services-title">{specialty.title}</h1>
                <div className="consultingIntroduction">
                  {specialty.introduction
                    .split(/\n\s*\n/)
                    .map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
              </ScrollReveal>

              <ScrollReveal
                className="consultingHeroVisualReveal"
                variant="fade"
                delayMs={100}
              >
                <ConsultingDecisionVisual />
              </ScrollReveal>
            </div>

            <nav
              className="consultingCategoryNav"
              aria-label="القطاعات الاستشارية"
            >
              {sectors.map((sector, index) => (
                <a
                  key={sector.id}
                  href={`#consulting-sector-${sector.id}`}
                >
                  <span aria-hidden="true">
                    {formatArabicNumber(index + 1).padStart(2, "٠")}
                  </span>
                  {sector.title}
                </a>
              ))}
            </nav>
          </Container>
        </section>

        <section
          className="consultingSectors"
          aria-labelledby="consulting-sectors-title"
        >
          <Container>
            <ScrollReveal className="consultingSectionHeading">
              <p className="consultingSectionEyebrow">
                {formatArabicNumber(1)} / القطاعات
              </p>
              <div>
                <h2 id="consulting-sectors-title">القطاعات الاستشارية</h2>
              </div>
            </ScrollReveal>

            <div className="consultingSectorGrid">
              {sectors.map((sector, index) => (
                <ScrollReveal
                  key={sector.id}
                  className={`consultingSectorReveal consultingSectorReveal${index + 1}`}
                  delayMs={(index % 2) * 70}
                  variant={index === 2 ? "fade" : "up"}
                >
                  <ConsultingSector sector={sector} index={index} />
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        <section
          className="consultingOutputs"
          aria-labelledby="consulting-outputs-title"
        >
          <Container>
            <div className="consultingOutputsLayout">
              <ScrollReveal className="consultingOutputsIntro">
                <p className="consultingSectionEyebrow">
                  {formatArabicNumber(2)} / الاستشارات المالية
                </p>
                <h2 id="consulting-outputs-title">
                  المخرجات الاستشارية المتوقعة
                </h2>
                <p>
                  {financialSector.title}
                </p>
              </ScrollReveal>

              <ol className="consultingOutputsList">
                {expectedOutputs.map((output, index) => (
                  <li key={output}>
                    <ScrollReveal
                      className="consultingOutputItem"
                      delayMs={(index % 3) * 55}
                    >
                      <span aria-hidden="true">
                        {formatArabicNumber(index + 1).padStart(2, "٠")}
                      </span>
                      <p>{output}</p>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        <section
          className="consultingMethodology"
          aria-labelledby="consulting-methodology-title"
        >
          <Container>
            <ScrollReveal className="consultingMethodologyHeading">
              <p className="consultingSectionEyebrow">
                {formatArabicNumber(3)} / آلية العمل
              </p>
              <h2 id="consulting-methodology-title">
                منهجيتنا في تقديم الخدمات الاستشارية
              </h2>
            </ScrollReveal>

            <ol className="consultingMethodologyList">
              {methodology.map((stage, index) => (
                <li key={stage.title}>
                  <ScrollReveal
                    className={`consultingMethodologyStage consultingMethodologyStage${index + 1}`}
                    delayMs={(index % 3) * 60}
                  >
                    <span className="consultingMethodologyNumber" aria-hidden="true">
                      {formatArabicNumber(index + 1).padStart(2, "٠")}
                    </span>
                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <BrandCTA
          id="consulting-closing-title"
          title={specialty.closingStatement}
          description={specialty.closingTagline}
        />
      </main>
      <Footer />
    </div>
  );
}
