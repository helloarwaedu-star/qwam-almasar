import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { trainingSpecialty } from "@/content";
import "./training-page.css";

export const metadata: Metadata = {
  title:
    "خدمات التدريب والتطوير المهني | قوام المسار للاستشارات المالية والإدارية",
  description: trainingSpecialty.introduction,
};

interface TrainingPhotoData {
  src: string;
  alt: string;
  photographer: string;
  source: string;
}

const heroPhoto: TrainingPhotoData = {
  src: "/images/training/training-hero-empty-conference.webp",
  alt: "قاعة مؤتمرات فارغة تضم صفوفًا من الطاولات والشاشات",
  photographer: "runda choo",
  source:
    "https://unsplash.com/photos/rows-of-empty-desks-in-a-modern-conference-room-8seo3zZSoBM",
};

const servicePhotos: Record<string, TrainingPhotoData> = {
  "training-needs-analysis": {
    src: "/images/training/training-needs-dashboard.webp",
    alt: "لوحة بيانات تعرض رسومًا ومؤشرات أداء على شاشة حاسوب محمول",
    photographer: "Luke Chesser",
    source:
      "https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00",
  },
  "training-program-design": {
    src: "/images/training/training-program-materials.webp",
    alt: "كتب وأوراق وقلم إلى جانب دفتر مفتوح",
    photographer: "Debby Hudson",
    source:
      "https://unsplash.com/photos/pile-of-books-beside-white-printer-paper-and-black-ballpoint-pen-asviIGR3CPE",
  },
  "programs-and-workshops": {
    src: "/images/training/training-workshop-empty-room.webp",
    alt: "قاعة فعاليات فارغة مجهزة بصفوف من المقاعد",
    photographer: "Kin Shing Lai",
    source:
      "https://unsplash.com/photos/empty-conference-room-with-chairs-arranged-in-a-circle-Bx7nJG0x6xo",
  },
  "leadership-and-middle-management": {
    src: "/images/training/training-leadership-planning-notepad.webp",
    alt: "دفتر على مكتب يحمل عبارة استراتيجية التسويق",
    photographer: "Walls.io",
    source:
      "https://unsplash.com/photos/a-notepad-with-the-words-marketing-strategy-written-on-it-WJRIxCK4Tsk",
  },
  "custom-institutional-training": {
    src: "/images/training/training-institutional-empty-room.webp",
    alt: "قاعة تدريب فارغة مجهزة بطاولات ومقاعد ومطبوعات",
    photographer: "Rodrigo Rodrigues",
    source:
      "https://unsplash.com/photos/empty-conference-room-with-tables-chairs-water-and-brochures-ujTIkY_OAas",
  },
  "training-impact-evaluation": {
    src: "/images/training/training-impact-metrics-dashboard.webp",
    alt: "جهاز لوحي يعرض رسمًا بيانيًا لسوق الأسهم على مكتب بجانب لوحة مفاتيح",
    photographer: "Jakub Żerdzicki",
    source:
      "https://unsplash.com/photos/tablet-displaying-stock-market-graph-ynllMMWBdi0",
  },
};

function TrainingPhoto({
  photo,
  highPriority = false,
  showCredit = true,
  sizes,
  className = "",
}: {
  photo: TrainingPhotoData;
  highPriority?: boolean;
  showCredit?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure className={`trainingPhotoFigure ${className}`}>
      <div className="trainingPhotoMedia">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={
            sizes ??
            "(min-width: 1280px) 1216px, (min-width: 641px) calc(100vw - 48px), calc(100vw - 32px)"
          }
          loading={highPriority ? "eager" : "lazy"}
          fetchPriority={highPriority ? "high" : undefined}
          className="trainingPhotoImage"
        />
      </div>
      {showCredit && (
        <figcaption
          className={`trainingPhotoCredit ${highPriority ? "trainingHeroPhotoCredit" : ""}`}
        >
          تصوير{" "}
          <a href={photo.source} target="_blank" rel="noreferrer">
            {photo.photographer} عبر Unsplash
          </a>
        </figcaption>
      )}
    </figure>
  );
}

export default function TrainingPage() {
  const specialty = trainingSpecialty;
  const { services, servicesHeading, closingParagraph } = specialty;

  if (
    !services ||
    services.length !== 6 ||
    !servicesHeading ||
    !closingParagraph
  ) {
    throw new Error("The training specialty is missing required content.");
  }

  return (
    <div className="training-page flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          aria-labelledby="training-title"
          className="trainingHero bg-[#F9FAFB] pb-14 pt-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12"
        >
          <Container>
            <nav aria-label="مسار التنقل" className="mb-8 sm:mb-10">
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

            <div className="trainingHeroHeading mb-8 sm:mb-10">
              <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
                التخصص الثاني
              </p>
              <h1
                id="training-title"
                className="max-w-5xl text-[clamp(2.6rem,6.6vw,6rem)] font-bold leading-[1.15] tracking-tight text-navy"
              >
                {specialty.title}
              </h1>
            </div>

            <div className="trainingHeroScene">
              <TrainingPhoto
                photo={heroPhoto}
                highPriority
                className="trainingHeroFigure"
              />
              <div className="trainingIntroPanel">
                <span aria-hidden="true" className="trainingIntroAccent" />
                <p className="text-base leading-8 text-gray sm:text-lg sm:leading-9">
                  {specialty.introduction}
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="training-services-title"
          className="trainingServicesSection bg-white py-16 sm:py-20 lg:py-24"
        >
          <Container>
            <div className="mb-10 max-w-4xl sm:mb-14 lg:mb-16">
              <h2
                id="training-services-title"
                className="text-2xl font-bold leading-9 text-navy sm:text-3xl sm:leading-10 lg:text-4xl"
              >
                {servicesHeading}
              </h2>
            </div>

            <ol className="trainingServiceList">
              {services.map((service, index) => {
                const photo = servicePhotos[service.slug];
                if (!photo) {
                  throw new Error(
                    `Missing approved photo for training service: ${service.slug}`,
                  );
                }

                return (
                  <li
                    key={service.slug}
                    className={`trainingServiceItem trainingServiceItem${index + 1}`}
                  >
                    <article className="trainingServiceArticle">
                      <ScrollReveal
                        className="trainingServicePhotoReveal"
                        delayMs={(index % 2) * 70}
                        variant="fade"
                      >
                        <TrainingPhoto
                          photo={photo}
                          showCredit={false}
                          sizes="(min-width: 1280px) 384px, (min-width: 1024px) 29vw, (min-width: 768px) 45vw, calc(100vw - 32px)"
                          className="trainingServiceFigure"
                        />
                      </ScrollReveal>
                      <span
                        aria-hidden="true"
                        className="trainingServiceIndex"
                      >
                        {String(index + 1)
                          .padStart(2, "0")
                          .replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])}
                      </span>
                      <div className="trainingServiceCopy">
                        <h3 className="text-lg font-bold leading-8 text-navy sm:text-xl sm:leading-9">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-gray sm:text-base sm:leading-8">
                          {service.description}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>

            <aside className="trainingClosingStatement mt-14 sm:mt-20">
              <span aria-hidden="true" className="trainingClosingRule" />
              <p className="max-w-5xl text-lg font-medium leading-9 text-white sm:text-xl sm:leading-10">
                {closingParagraph}
              </p>
            </aside>

            <div className="mt-10 sm:mt-12">
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center rounded-sm border-b border-navy/25 pb-2 font-bold text-navy transition-colors hover:border-turquoise hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4"
              >
                العودة إلى الخدمات
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
