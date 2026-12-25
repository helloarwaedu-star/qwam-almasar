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
import "./consulting-organizational-development-training.css";

type CompleteDevelopmentTrainingSubspecialty = ServiceCategory & {
  introduction: string;
};

function isCompleteDevelopmentTrainingSubspecialty(
  subspecialty: ServiceCategory | undefined,
): subspecialty is CompleteDevelopmentTrainingSubspecialty {
  return Boolean(subspecialty?.introduction?.trim());
}

function getDevelopmentTrainingSubspecialty() {
  const subspecialty = consultingServicesSpecialty.subspecialties?.find(
    (item) =>
      item.id === "consulting-organizational-development-training",
  );

  if (!isCompleteDevelopmentTrainingSubspecialty(subspecialty)) {
    throw new Error(
      "The organizational development and training subspecialty is missing.",
    );
  }

  return subspecialty;
}

const developmentTrainingSubspecialty =
  getDevelopmentTrainingSubspecialty();

export const metadata: Metadata = {
  title: `${developmentTrainingSubspecialty.title} | قوام المسار للاستشارات المالية والإدارية`,
  description: developmentTrainingSubspecialty.introduction,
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
    src: "/images/training/training-hero-empty-conference.webp",
    alt: "قاعة تدريب فارغة مجهزة بمقاعد وطاولات",
  },
  {
    src: "/images/training/training-leadership-planning-notepad.webp",
    alt: "مفكرة عمل لتخطيط الاستراتيجية",
  },
  {
    src: "/images/training/training-needs-dashboard.webp",
    alt: "لوحة بيانات تعرض رسومًا ومؤشرات أداء",
  },
  {
    src: "/images/training/training-program-materials.webp",
    alt: "كتب وأوراق وأدوات لإعداد مادة تدريبية",
  },
  {
    src: "/images/training/training-impact-metrics-dashboard.webp",
    alt: "شاشة تعرض مخططات ومقاييس تحليلية",
  },
] as const;

function formatArabicNumber(value: number) {
  return new Intl.NumberFormat("ar-SA", { useGrouping: false }).format(value);
}

function DevelopmentTrainingServiceCard({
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
  const sizes =
    index < 2 || index > 4
      ? "(min-width: 1280px) 601px, (min-width: 901px) calc(50vw - 32px), (min-width: 641px) calc(50vw - 40px), calc(100vw - 32px)"
      : "(min-width: 1280px) 393px, (min-width: 901px) calc(33.333vw - 35px), (min-width: 641px) calc(50vw - 40px), calc(100vw - 32px)";

  return (
    <article className="developmentTrainingCard">
      <details className="developmentTrainingDisclosure">
        <summary
          className="developmentTrainingSummary"
          aria-controls={panelId}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            className="developmentTrainingImage"
          />
          <span className="developmentTrainingShade" aria-hidden="true" />
          <span className="developmentTrainingNumber" aria-hidden="true">
            {number}
          </span>
          <span className="developmentTrainingTitle">{service.title}</span>
          <span className="developmentTrainingPrompt" aria-hidden="true">
            <ArrowUpLeft size={18} />
          </span>
          <span className="developmentTrainingClose">
            <X aria-hidden="true" size={18} />
            <span className="sr-only">إغلاق تفاصيل الخدمة</span>
          </span>
        </summary>
      </details>

      <div
        id={panelId}
        className="developmentTrainingPanel"
        aria-labelledby={titleId}
      >
        <div className="developmentTrainingPanelTopline">
          <span>{number}</span>
          <span className="developmentTrainingPanelRule" aria-hidden="true" />
        </div>
        <h3 id={titleId}>{service.title}</h3>
        <p>{service.description}</p>
        <span className="developmentTrainingPanelAccent" aria-hidden="true" />
      </div>
    </article>
  );
}

function DevelopmentTrainingHeroVisual() {
  return (
    <div className="developmentTrainingHeroVisual" aria-hidden="true">
      <Image
        src="/images/training/training-hero-empty-conference.webp"
        alt=""
        fill
        sizes="(min-width: 1280px) 553px, (min-width: 1024px) calc(47.5vw - 50px), (min-width: 641px) 42vw, calc(100vw - 32px)"
        loading="eager"
        fetchPriority="high"
        className="developmentTrainingHeroImage"
      />
      <span className="developmentTrainingHeroImageShade" />
      <span className="developmentTrainingVisualFrame" />
      <span className="developmentTrainingVisualSeal" />
    </div>
  );
}

export default function ConsultingOrganizationalDevelopmentTrainingPage() {
  const subspecialty = getDevelopmentTrainingSubspecialty();
  const { services } = subspecialty;

  if (services.length !== 7 || services.length !== serviceImages.length) {
    throw new Error(
      "The organizational development and training services or images are incomplete.",
    );
  }

  return (
    <div className="developmentTrainingPage flex min-h-screen flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          className="developmentTrainingHero"
          aria-labelledby="development-training-title"
        >
          <Container>
            <nav
              aria-label="مسار التنقل"
              className="developmentTrainingBreadcrumb"
            >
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

            <div className="developmentTrainingHeroGrid">
              <ScrollReveal className="developmentTrainingHeroCopy">
                <p className="developmentTrainingEyebrow">
                  <span aria-hidden="true" />
                  {consultingServicesSpecialty.title}
                </p>
                <h1 id="development-training-title">{subspecialty.title}</h1>
                <p className="developmentTrainingIntroduction">
                  {subspecialty.introduction}
                </p>
                <a
                  className="developmentTrainingExplore"
                  href="#development-training-services"
                >
                  استكشف الخدمات
                  <ArrowLeft aria-hidden="true" size={18} />
                </a>
              </ScrollReveal>

              <ScrollReveal
                className="developmentTrainingVisualReveal"
                delayMs={120}
                variant="fade"
              >
                <DevelopmentTrainingHeroVisual />
              </ScrollReveal>
            </div>

            <div className="developmentTrainingHeroFoot" aria-hidden="true">
              <span>قوام المسار</span>
              <span className="developmentTrainingHeroFootRule" />
              <span>{formatArabicNumber(services.length)} خدمات متخصصة</span>
            </div>
          </Container>
        </section>

        <section
          id="development-training-services"
          className="developmentTrainingServices"
          aria-labelledby="development-training-services-title"
        >
          <Container>
            <ScrollReveal className="developmentTrainingSectionHeading">
              <div>
                <p className="developmentTrainingSectionEyebrow">
                  <span aria-hidden="true">٠١</span>
                  نطاق الخدمات
                </p>
                <h2 id="development-training-services-title">
                  {subspecialty.title}
                </h2>
              </div>
              <p className="developmentTrainingSectionNote">
                اضغط أو مرّر المؤشر أو ركّز على البطاقة لعرض التفاصيل.
              </p>
            </ScrollReveal>

            <ol className="developmentTrainingGrid">
              {services.map((service, index) => (
                <li
                  className="developmentTrainingItem"
                  key={service.slug}
                >
                  <ScrollReveal
                    className="developmentTrainingReveal"
                    delayMs={Math.min(index * 70, 350)}
                    variant={index === 0 ? "scale" : "up"}
                  >
                    <DevelopmentTrainingServiceCard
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
          className="developmentTrainingClosing"
          aria-labelledby="development-training-contact-title"
        >
          <Container>
            <ScrollReveal
              className="developmentTrainingClosingPanel"
              variant="fade"
            >
              <div>
                <p className="developmentTrainingSectionEyebrow">
                  <span aria-hidden="true">٠٢</span>
                  تواصل
                </p>
                <h2 id="development-training-contact-title">
                  {subspecialty.title}
                </h2>
              </div>
              <Link
                className="developmentTrainingContactLink"
                href="/#contact-cta-title"
                aria-label="انتقل إلى قسم التواصل في الصفحة الرئيسية"
              >
                تواصل معنا
                <ArrowLeft aria-hidden="true" size={19} />
              </Link>
              <span
                className="developmentTrainingClosingMark"
                aria-hidden="true"
              />
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
