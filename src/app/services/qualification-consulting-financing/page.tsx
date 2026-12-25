import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { qualificationConsultingFinancingSpecialty } from "@/content";
import type { ServiceCategory, ServiceSubservice } from "@/content/types";
import "./qualification-consulting-financing.css";

export const metadata: Metadata = {
  title:
    "خدمات التأهيل والاستشارات والتمويل | قوام المسار للاستشارات المالية والإدارية",
  description: qualificationConsultingFinancingSpecialty.introduction,
};

function formatArabicNumber(value: number) {
  return String(value)
    .padStart(2, "0")
    .replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);
}

function ServiceEntry({
  service,
  index,
}: {
  service: ServiceSubservice;
  index: number;
}) {
  return (
    <article className="qcfServiceEntry">
      <span className="qcfServiceIndex" aria-hidden="true">
        {formatArabicNumber(index + 1)}
      </span>
      <div>
        <h3 className="qcfServiceTitle">{service.title}</h3>
        <p className="qcfServiceDescription">{service.description}</p>
      </div>
    </article>
  );
}

function ServiceCategorySection({
  category,
  index,
}: {
  category: ServiceCategory;
  index: number;
}) {
  const sectionClassNumber = String(index + 1).padStart(2, "0");
  const sectionNumber = formatArabicNumber(index + 1);

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className={`qcfCategory qcfCategory${sectionClassNumber}`}
    >
      <Container>
        <ScrollReveal className="qcfScrollReveal" delayMs={80}>
          <div className="qcfCategoryHeading">
            <span className="qcfCategoryNumber" aria-hidden="true">
              {sectionNumber}
            </span>
            <div className="qcfCategoryTitleWrap">
              <span className="qcfCategoryRule" aria-hidden="true" />
              <h2 id={`${category.id}-title`} className="qcfCategoryTitle">
                {category.title}
              </h2>
            </div>
          </div>
        </ScrollReveal>

        <ol className="qcfServiceList">
          {category.services.map((service, serviceIndex) => (
            <li className="qcfServiceItem" key={service.slug}>
              <ScrollReveal
                className="qcfScrollReveal h-full"
                delayMs={(serviceIndex % 3) * 100}
                variant={serviceIndex === 0 ? "fade" : "up"}
              >
                <ServiceEntry service={service} index={serviceIndex} />
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export default function QualificationConsultingFinancingPage() {
  const specialty = qualificationConsultingFinancingSpecialty;
  const { categories, introduction } = specialty;

  if (
    !introduction.trim() ||
    !categories ||
    categories.length !== 4 ||
    categories.reduce((total, category) => total + category.services.length, 0) !==
      12
  ) {
    throw new Error(
      "The qualification, consulting, and financing specialty is missing required content.",
    );
  }

  return (
    <div className="qcfPage flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="qcfHero" aria-labelledby="qcf-title">
          <Container>
            <nav aria-label="مسار التنقل" className="qcfBreadcrumb">
              <ol>
                <li>
                  <Link href="/services">الخدمات</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{specialty.title}</li>
              </ol>
            </nav>

            <div className="qcfHeroLayout">
              <ScrollReveal className="qcfScrollReveal qcfHeroCopy">
                <p className="qcfEyebrow">
                  التخصص الثالث
                </p>
                <h1 id="qcf-title">{specialty.title}</h1>
                <p className="qcfIntroduction">{introduction}</p>
              </ScrollReveal>

              <ScrollReveal
                className="qcfScrollReveal qcfHeroVisualReveal"
                variant="fade"
                delayMs={100}
              >
                <div className="qcfHeroVisual" aria-hidden="true">
                  <div className="qcfVisualFrame">
                    <span className="qcfVisualOrbit qcfVisualOrbitOuter" />
                    <span className="qcfVisualOrbit qcfVisualOrbitInner" />
                    <svg
                      className="qcfVisualDiagram"
                      viewBox="0 0 560 440"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M92 336H468M126 296V198L218 244V198L310 244V198L402 244V156"
                        stroke="#0F4C81"
                        strokeOpacity=".56"
                        strokeWidth="2"
                      />
                      <path
                        d="M126 296H402"
                        stroke="#14B8A6"
                        strokeOpacity=".7"
                        strokeWidth="2"
                        strokeDasharray="5 8"
                      />
                      <rect
                        x="100"
                        y="92"
                        width="52"
                        height="204"
                        rx="2"
                        fill="#0F4C81"
                        fillOpacity=".08"
                        stroke="#0F4C81"
                        strokeOpacity=".18"
                      />
                      <rect
                        x="192"
                        y="138"
                        width="52"
                        height="158"
                        rx="2"
                        fill="#14B8A6"
                        fillOpacity=".1"
                        stroke="#14B8A6"
                        strokeOpacity=".34"
                      />
                      <rect
                        x="284"
                        y="184"
                        width="52"
                        height="112"
                        rx="2"
                        fill="#D4AF37"
                        fillOpacity=".12"
                        stroke="#D4AF37"
                        strokeOpacity=".45"
                      />
                      <rect
                        x="376"
                        y="108"
                        width="52"
                        height="188"
                        rx="2"
                        fill="#0F4C81"
                        fillOpacity=".05"
                        stroke="#0F4C81"
                        strokeOpacity=".2"
                      />
                      <circle cx="402" cy="156" r="7" fill="#D4AF37" />
                      <circle
                        cx="402"
                        cy="156"
                        r="14"
                        stroke="#D4AF37"
                        strokeOpacity=".28"
                      />
                      <path
                        d="M78 350H482"
                        stroke="#0F4C81"
                        strokeOpacity=".14"
                      />
                    </svg>
                    <span className="qcfVisualSeal">
                      <span className="qcfSealRing" />
                      <span className="qcfSealCore" />
                    </span>
                    <span className="qcfVisualCorner qcfVisualCornerTop" />
                    <span className="qcfVisualCorner qcfVisualCornerBottom" />
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <nav className="qcfCategoryNav" aria-label="تصنيفات الخدمات">
              {categories.map((category, index) => (
                <a key={category.id} href={`#${category.id}`}>
                  <span aria-hidden="true">
                    {formatArabicNumber(index + 1)}
                  </span>
                  {category.title}
                </a>
              ))}
            </nav>
          </Container>
        </section>

        <div className="qcfCategories">
          {categories.map((category, index) => (
            <ServiceCategorySection
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
