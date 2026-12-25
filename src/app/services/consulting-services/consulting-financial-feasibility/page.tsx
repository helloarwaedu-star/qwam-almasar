import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { consultingServicesSpecialty } from "@/content";
import type { ServiceCategory } from "@/content/types";
import { FinancialVisualMotion } from "./financial-visual-motion";
import "./consulting-financial-feasibility.css";

type CompleteFinancialSubspecialty = ServiceCategory & {
  introduction: string;
  expectedOutputs: string[];
};

function isCompleteFinancialSubspecialty(
  subspecialty: ServiceCategory | undefined,
): subspecialty is CompleteFinancialSubspecialty {
  return Boolean(
    subspecialty?.introduction?.trim() &&
      subspecialty.expectedOutputs?.length,
  );
}

function getFinancialSubspecialty() {
  const subspecialty = consultingServicesSpecialty.subspecialties?.find(
    (item) => item.id === "consulting-financial-feasibility",
  );

  if (!isCompleteFinancialSubspecialty(subspecialty)) {
    throw new Error(
      "The financial consulting and feasibility subspecialty is missing.",
    );
  }

  return subspecialty;
}

const financialSubspecialty = getFinancialSubspecialty();

export const metadata: Metadata = {
  title: `${financialSubspecialty.title} | قوام المسار للاستشارات المالية والإدارية`,
  description: financialSubspecialty.introduction,
};

function formatArabicNumber(value: number) {
  return new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(value);
}

const serviceImages = [
  {
    src: "/images/governance-risk/institutional-governance.webp",
    alt: "واجهات مبانٍ مؤسسية حديثة من منظور سفلي",
  },
  {
    src: "/images/training/training-needs-dashboard.webp",
    alt: "شاشة تعرض مخططات ومقاييس تحليلية",
  },
  {
    src: "/images/training/training-program-materials.webp",
    alt: "كتب وأوراق وأدوات لإعداد مادة تدريبية",
  },
  {
    src: "/images/training/training-impact-metrics-dashboard.webp",
    alt: "جهاز لوحي يعرض مخططًا ماليًا",
  },
  {
    src: "/images/governance-risk/enterprise-risk.webp",
    alt: "مكعبات تحمل كلمة المخاطر بجوار عدسة مكبرة",
  },
  {
    src: "/images/governance-risk/internal-controls.webp",
    alt: "قلم فوق أوراق عمل ومراجعة",
  },
] as const;

function FinancialServiceImageCard({
  service,
  index,
}: {
  service: ServiceCategory["services"][number];
  index: number;
}) {
  const image = serviceImages[index];
  if (!image) {
    throw new Error(`The image for service ${service.slug} is missing.`);
  }

  const number = formatArabicNumber(index + 1).padStart(2, "٠");
  const panelId = `${service.slug}-details`;
  const titleId = `${service.slug}-title`;

  return (
    <article className="financialServiceCard">
      <details className="financialServiceDisclosure">
        <summary
          className="financialServiceSummary"
          aria-controls={panelId}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 389px, (min-width: 901px) calc(33.333vw - 34px), (min-width: 641px) calc(50vw - 28px), calc(100vw - 32px)"
            className="financialServiceImage"
          />
          <span className="financialServiceShade" aria-hidden="true" />
          <span className="financialServiceCardIndex" aria-hidden="true">
            {number}
          </span>
          <span className="financialServiceTitle">{service.title}</span>
          <span className="financialServicePrompt" aria-hidden="true">
            <ArrowUpLeft size={18} />
          </span>
          <span className="financialServiceClose">
            <X aria-hidden="true" size={18} />
            <span className="sr-only">إغلاق تفاصيل الخدمة</span>
          </span>
        </summary>
      </details>

      <div
        id={panelId}
        className="financialServicePanel"
        aria-labelledby={titleId}
      >
        <div className="financialServicePanelTopline">
          <span>{number}</span>
          <span className="financialServicePanelRule" aria-hidden="true" />
        </div>
        <h3 id={titleId}>{service.title}</h3>
        <p>{service.description}</p>
        <span className="financialServicePanelAccent" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function ConsultingFinancialFeasibilityPage() {
  const subspecialty = getFinancialSubspecialty();
  const { services, expectedOutputs } = subspecialty;

  if (
    services.length !== 6 ||
    expectedOutputs.length !== 6 ||
    services.length !== serviceImages.length
  ) {
    throw new Error(
      "The financial consulting and feasibility content is incomplete.",
    );
  }

  return (
    <div className="financialConsultingPage flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="financialHero" aria-labelledby="financial-title">
          <Container>
            <nav aria-label="مسار التنقل" className="financialBreadcrumb">
              <ol>
                <li>
                  <Link href="/services">الخدمات</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services/consulting-services">
                    خدماتنا الاستشارية
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{subspecialty.title}</li>
              </ol>
            </nav>

            <div className="financialHeroGrid">
              <ScrollReveal className="financialHeroCopy">
                <p className="financialEyebrow">
                  <span aria-hidden="true">قوام المسار</span>
                  استشارات مالية ودراسات جدوى
                </p>
                <h1 id="financial-title">{subspecialty.title}</h1>
                <p className="financialIntroduction">
                  {subspecialty.introduction}
                </p>
                <a className="financialExploreLink" href="#financial-services">
                  استعرض الخدمات
                  <ArrowLeft aria-hidden="true" size={18} />
                </a>
              </ScrollReveal>

              <ScrollReveal
                className="financialHeroVisualReveal"
                delayMs={100}
                variant="fade"
              >
                <FinancialVisualMotion />
              </ScrollReveal>
            </div>

            <div className="financialHeroIndex" aria-hidden="true">
              <span>{formatArabicNumber(services.length)}</span>
              <span>خدمات استشارية مالية</span>
              <span className="financialIndexRule" />
            </div>
          </Container>
        </section>

        <section
          id="financial-services"
          className="financialServices"
          aria-labelledby="financial-services-title"
        >
          <Container>
            <ScrollReveal className="financialSectionHeading">
              <p className="financialSectionKicker">
                <span aria-hidden="true">01</span>
                مجالات الاستشارة
              </p>
              <h2 id="financial-services-title">الخدمات المالية والاستثمارية</h2>
            </ScrollReveal>

            <ol className="financialServiceList">
              {services.map((service, index) => (
                <li className="financialServiceItem" key={service.slug}>
                  <ScrollReveal
                    className="financialServiceReveal"
                    delayMs={Math.min(index * 60, 300)}
                    variant={index === 0 ? "scale" : index % 2 ? "fade" : "up"}
                  >
                    <FinancialServiceImageCard
                      service={service}
                      index={index}
                    />
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section
          className="financialOutputs"
          aria-labelledby="financial-outputs-title"
        >
          <Container>
            <div className="financialOutputsLayout">
              <ScrollReveal className="financialOutputsIntro">
                <p className="financialSectionKicker">
                  <span aria-hidden="true">02</span>
                  المخرجات
                </p>
                <h2 id="financial-outputs-title">
                  المخرجات الاستشارية المتوقعة
                </h2>
                <span className="financialOutputsAccent" aria-hidden="true" />
              </ScrollReveal>

              <ol className="financialOutputList">
                {expectedOutputs.map((output, index) => (
                  <li className="financialOutputItem" key={output}>
                    <ScrollReveal
                      className="financialOutputReveal"
                      delayMs={(index % 3) * 70}
                      variant={index % 2 ? "fade" : "up"}
                    >
                      <span className="financialOutputIndex" aria-hidden="true">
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

        <section className="financialContact">
          <Container>
            <ScrollReveal className="financialContactPanel" variant="fade">
              <div>
                <p className="financialSectionKicker">
                  <span aria-hidden="true">03</span>
                  التواصل
                </p>
                <h2>تواصل مع قوام المسار</h2>
              </div>
              <Link
                className="financialContactLink"
                href="/#contact-cta-title"
                aria-label="انتقل إلى قسم التواصل في الصفحة الرئيسية"
              >
                تواصل معنا
                <ArrowLeft aria-hidden="true" size={19} />
              </Link>
              <span className="financialContactMark" aria-hidden="true" />
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
