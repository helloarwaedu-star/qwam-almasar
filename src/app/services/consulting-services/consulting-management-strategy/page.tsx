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
import { StrategyVisualMotion } from "./strategy-visual-motion";
import "./consulting-management-strategy.css";

type CompleteManagementStrategySubspecialty = ServiceCategory & {
  introduction: string;
};

function isCompleteManagementStrategySubspecialty(
  subspecialty: ServiceCategory | undefined,
): subspecialty is CompleteManagementStrategySubspecialty {
  return Boolean(subspecialty?.introduction?.trim());
}

function getManagementStrategySubspecialty() {
  const subspecialty = consultingServicesSpecialty.subspecialties?.find(
    (subspecialty) =>
      subspecialty.id === "consulting-management-strategy",
  );

  if (!isCompleteManagementStrategySubspecialty(subspecialty)) {
    throw new Error("The management and strategic consulting subspecialty is missing.");
  }

  return subspecialty;
}

const managementStrategySubspecialty = getManagementStrategySubspecialty();

export const metadata: Metadata = {
  title: `${managementStrategySubspecialty.title} | قوام المسار للاستشارات المالية والإدارية`,
  description: managementStrategySubspecialty.introduction,
};

function formatArabicNumber(value: number) {
  return new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(value);
}

const serviceImages = [
  {
    src: "/images/training/training-leadership-planning-notepad.webp",
    alt: "مفكرة عمل لتخطيط الاستراتيجية",
  },
  {
    src: "/images/governance-risk/enterprise-risk.webp",
    alt: "مكعبات تحمل كلمة المخاطر بجوار عدسة مكبرة",
  },
  {
    src: "/images/governance-risk/institutional-governance.webp",
    alt: "واجهات مبانٍ مؤسسية حديثة من منظور سفلي",
  },
  {
    src: "/images/training/training-impact-metrics-dashboard.webp",
    alt: "شاشة تعرض مخططات ومقاييس تحليلية",
  },
  {
    src: "/images/governance-risk/internal-controls.webp",
    alt: "قلم فوق أوراق عمل ومراجعة",
  },
  {
    src: "/images/training/training-needs-dashboard.webp",
    alt: "لوحة بيانات تعرض رسومًا ومؤشرات أداء",
  },
  {
    src: "/images/governance-risk/quality-excellence.webp",
    alt: "تكوين هندسي متماثل لواجهات مبانٍ حديثة",
  },
] as const;

function ServiceImageCard({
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
    <article className="strategyServiceCard">
      <details className="strategyServiceDisclosure">
        <summary
          className="strategyServiceSummary"
          aria-controls={panelId}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 389px, (min-width: 901px) calc(33.333vw - 34px), (min-width: 641px) calc(50vw - 28px), calc(100vw - 32px)"
            className="strategyServiceImage"
          />
          <span className="strategyServiceShade" aria-hidden="true" />
          <span className="strategyServiceCardNumber" aria-hidden="true">
            {number}
          </span>
          <span className="strategyServiceTitle">{service.title}</span>
          <span className="strategyServicePrompt" aria-hidden="true">
            <ArrowUpLeft size={18} />
          </span>
          <span className="strategyServiceClose">
            <X aria-hidden="true" size={18} />
            <span className="sr-only">إغلاق تفاصيل الخدمة</span>
          </span>
        </summary>
      </details>

      <div
        id={panelId}
        className="strategyServicePanel"
        aria-labelledby={titleId}
      >
        <div className="strategyServicePanelTopline">
          <span>{number}</span>
          <span className="strategyServicePanelRule" aria-hidden="true" />
        </div>
        <h3 id={titleId}>{service.title}</h3>
        <p>{service.description}</p>
        <span className="strategyServicePanelAccent" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function ConsultingManagementStrategyPage() {
  const subspecialty = getManagementStrategySubspecialty();
  const services = subspecialty.services;

  if (services.length !== 7 || services.length !== serviceImages.length) {
    throw new Error(
      "The management and strategic consulting content is incomplete.",
    );
  }

  return (
    <div className="strategyConsultingPage flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="strategyHero" aria-labelledby="strategy-title">
          <Container>
            <nav aria-label="مسار التنقل" className="strategyBreadcrumb">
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

            <div className="strategyHeroGrid">
              <ScrollReveal className="strategyHeroCopy">
                <p className="strategyEyebrow">
                  <span aria-hidden="true" />
                  استشارات الإدارة والاستراتيجية
                </p>
                <h1 id="strategy-title">{subspecialty.title}</h1>
                <p className="strategyIntroduction">
                  {subspecialty.introduction}
                </p>
                <a className="strategyExploreLink" href="#strategy-services">
                  استكشف الخدمات
                  <ArrowLeft aria-hidden="true" size={18} />
                </a>
              </ScrollReveal>

              <ScrollReveal
                className="strategyHeroVisualReveal"
                delayMs={120}
                variant="fade"
              >
                <StrategyVisualMotion />
              </ScrollReveal>
            </div>
            <div className="strategyHeroFoot" aria-hidden="true">
              <span>قوام المسار</span>
              <span className="strategyHeroFootRule" />
              <span>{formatArabicNumber(services.length)} خدمات استشارية</span>
            </div>
          </Container>
        </section>

        <section
          id="strategy-services"
          className="strategyServices"
          aria-labelledby="strategy-services-title"
        >
          <Container>
            <ScrollReveal className="strategySectionHeading">
              <div>
                <p className="strategySectionEyebrow">
                  {formatArabicNumber(1).padStart(2, "٠")} / نطاق العمل
                </p>
                <h2 id="strategy-services-title">الخدمات الاستشارية</h2>
              </div>
              <p>
                مجالات متكاملة لدعم التخطيط والتحليل وتطوير الأداء المؤسسي.
              </p>
            </ScrollReveal>

            <ol className="strategyServiceList">
              {services.map((service, index) => (
                <li className="strategyServiceItem" key={service.slug}>
                  <ScrollReveal
                    className="strategyServiceReveal"
                    delayMs={Math.min(index * 70, 420)}
                    variant={index === 0 ? "scale" : index % 2 ? "fade" : "up"}
                  >
                    <ServiceImageCard service={service} index={index} />
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="strategyClosing" aria-labelledby="strategy-contact">
          <Container>
            <ScrollReveal className="strategyClosingPanel" variant="fade">
              <div className="strategyClosingCopy">
                <p className="strategySectionEyebrow">
                  {formatArabicNumber(2).padStart(2, "٠")} / تواصل
                </p>
                <h2 id="strategy-contact">
                  هل ترغب في مناقشة احتياجك الاستشاري؟
                </h2>
              </div>
              <Link
                className="strategyContactLink"
                href="/#contact-cta-title"
                aria-label="تواصل معنا عبر صفحة التواصل في الصفحة الرئيسية"
              >
                تواصل معنا
                <ArrowLeft aria-hidden="true" size={19} />
              </Link>
              <span className="strategyClosingOrbit" aria-hidden="true" />
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
