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
import "./consulting-governance-risk.css";

type CompleteGovernanceSubspecialty = ServiceCategory & {
  introduction: string;
};

function isCompleteGovernanceSubspecialty(
  subspecialty: ServiceCategory | undefined,
): subspecialty is CompleteGovernanceSubspecialty {
  return Boolean(subspecialty?.introduction?.trim());
}

function getGovernanceSubspecialty() {
  const subspecialty = consultingServicesSpecialty.subspecialties?.find(
    (item) => item.id === "consulting-governance-risk",
  );

  if (!isCompleteGovernanceSubspecialty(subspecialty)) {
    throw new Error("The governance and risk subspecialty is missing.");
  }

  return subspecialty;
}

const governanceSubspecialty = getGovernanceSubspecialty();

export const metadata: Metadata = {
  title: `${governanceSubspecialty.title} | قوام المسار للاستشارات المالية والإدارية`,
  description: governanceSubspecialty.introduction,
};

const serviceImages = [
  {
    src: "/images/governance-risk/institutional-governance.webp",
    alt: "واجهات مبانٍ مؤسسية حديثة من منظور سفلي",
  },
  {
    src: "/images/governance-risk/policies-manuals.webp",
    alt: "ملفات ومستندات مرتبة في مساحة مؤسسية",
  },
  {
    src: "/images/governance-risk/enterprise-risk.webp",
    alt: "مكعبات تحمل كلمة المخاطر بجوار عدسة مكبرة",
  },
  {
    src: "/images/governance-risk/internal-controls.webp",
    alt: "قلم فوق أوراق عمل ومراجعة",
  },
  {
    src: "/images/governance-risk/institutional-compliance.webp",
    alt: "مجلدات بيضاء مرتبة على سطح فاتح",
  },
  {
    src: "/images/governance-risk/quality-excellence.webp",
    alt: "تكوين هندسي متماثل لواجهات مبانٍ حديثة",
  },
] as const;

function formatArabicNumber(value: number) {
  return new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(value);
}

function ServiceImageCard({
  service,
  index,
}: {
  service: ServiceCategory["services"][number];
  index: number;
}) {
  const image = serviceImages[index];
  const number = formatArabicNumber(index + 1).padStart(2, "٠");

  return (
    <article className="governanceCard">
      <details className="governanceCardDisclosure">
        <summary
          className="governanceCardSummary"
          aria-controls={`${service.slug}-details`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 389px, (min-width: 1025px) calc(33.333vw - 35px), (min-width: 641px) calc(50vw - 33px), calc(100vw - 32px)"
            className="governanceCardImage"
          />
          <span className="governanceCardShade" aria-hidden="true" />
          <span className="governanceCardNumber" aria-hidden="true">
            {number}
          </span>
          <span className="governanceCardTitle">{service.title}</span>
          <span className="governanceCardPrompt" aria-hidden="true">
            <ArrowUpLeft size={18} />
          </span>
          <span className="governanceCardClose">
            <X aria-hidden="true" size={18} />
            <span className="sr-only">إغلاق تفاصيل الخدمة</span>
          </span>
        </summary>
      </details>

      <div
        id={`${service.slug}-details`}
        className="governanceCardPanel"
        aria-labelledby={`${service.slug}-details-title`}
      >
        <div className="governancePanelTopline">
          <span>{number}</span>
          <span className="governancePanelRule" aria-hidden="true" />
        </div>
        <h3 id={`${service.slug}-details-title`}>{service.title}</h3>
        <p>{service.description}</p>
        <span className="governancePanelAccent" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function ConsultingGovernanceRiskPage() {
  const subspecialty = getGovernanceSubspecialty();
  const { services } = subspecialty;

  if (services.length !== serviceImages.length) {
    throw new Error(
      "The governance and risk service images do not match the service content.",
    );
  }

  return (
    <div className="governancePage flex min-h-screen flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="governanceHero" aria-labelledby="governance-title">
          <Container>
            <nav aria-label="مسار التنقل" className="governanceBreadcrumb">
              <ol>
                <li>
                  <Link href="/services">الخدمات</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services/consulting-services">
                    {consultingServicesSpecialty.title}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{subspecialty.title}</li>
              </ol>
            </nav>

            <div className="governanceHeroGrid">
              <ScrollReveal className="governanceHeroCopy">
                <p className="governanceEyebrow">
                  <span aria-hidden="true" />
                  {consultingServicesSpecialty.title}
                </p>
                <h1 id="governance-title">{subspecialty.title}</h1>
                <p className="governanceIntroduction">
                  {subspecialty.introduction}
                </p>
                <a className="governanceExploreLink" href="#governance-services">
                  استكشف الخدمات
                  <ArrowLeft aria-hidden="true" size={18} />
                </a>
              </ScrollReveal>

              <ScrollReveal
                className="governanceHeroVisualReveal"
                delayMs={140}
                variant="fade"
              >
                <div className="governanceFramework" aria-hidden="true">
                  <div className="governanceFrameworkGrid" />
                  <svg
                    className="governanceFrameworkLines"
                    viewBox="0 0 520 420"
                    fill="none"
                    focusable="false"
                  >
                    <path d="M260 105V190M100 190H420M100 190V275M260 190V275M420 190V275" />
                    <circle cx="260" cy="96" r="13" />
                    <circle cx="100" cy="283" r="11" />
                    <circle cx="260" cy="283" r="11" />
                    <circle cx="420" cy="283" r="11" />
                    <rect x="208" y="34" width="104" height="48" rx="2" />
                    <rect x="49" y="302" width="102" height="52" rx="2" />
                    <rect x="209" y="302" width="102" height="52" rx="2" />
                    <rect x="369" y="302" width="102" height="52" rx="2" />
                  </svg>
                  <span className="governanceFrameworkSeal" />
                  <span className="governanceFrameworkCorner" />
                </div>
              </ScrollReveal>
            </div>

            <div className="governanceHeroFoot" aria-hidden="true">
              <span>قوام المسار</span>
              <span className="governanceHeroFootRule" />
              <span>
                {formatArabicNumber(services.length)} خدمات استشارية
              </span>
            </div>
          </Container>
        </section>

        <section
          id="governance-services"
          className="governanceServices"
          aria-labelledby="governance-services-title"
        >
          <Container>
            <ScrollReveal className="governanceSectionHeading">
              <div>
                <p className="governanceSectionEyebrow">
                  <span aria-hidden="true">٠١</span>
                  نطاق الخدمات
                </p>
                <h2 id="governance-services-title">{subspecialty.title}</h2>
              </div>
              <p className="governanceSectionNote">
                مرّر المؤشر أو ركّز على البطاقة لعرض التفاصيل.
              </p>
            </ScrollReveal>

            <ol className="governanceServiceGrid">
              {services.map((service, index) => (
                <li className="governanceServiceItem" key={service.slug}>
                  <ScrollReveal
                    className="governanceServiceReveal"
                    delayMs={Math.min((index % 3) * 90, 180)}
                    variant={index === 0 ? "scale" : "up"}
                  >
                    <ServiceImageCard service={service} index={index} />
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="governanceClosing" aria-labelledby="governance-contact">
          <Container>
            <ScrollReveal className="governanceClosingPanel" variant="fade">
              <div>
                <p className="governanceSectionEyebrow">
                  <span aria-hidden="true">٠٢</span>
                  تواصل
                </p>
                <h2 id="governance-contact">
                  {subspecialty.title}
                </h2>
              </div>
              <Link className="governanceContactLink" href="/#contact-cta-title">
                تواصل معنا
                <ArrowLeft aria-hidden="true" size={19} />
              </Link>
              <span className="governanceClosingMark" aria-hidden="true" />
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
