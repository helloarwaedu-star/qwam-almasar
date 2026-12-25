import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { TrainingTrackImage } from "@/components/training/training-track-image";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { trainingTracks } from "@/content";
import "./training-programs.css";

export const metadata: Metadata = {
  title: "البرامج التدريبية المتخصصة | قوام المسار للاستشارات المالية والإدارية",
  description:
    "تعتزم قوام المسار تطوير محفظة تدريبية متنوعة، تقدم بصورة برامج مستقلة أو مسارات مهنية متكاملة وفق احتياجات العملاء.",
};

export default function TrainingProgramsPage() {
  return (
    <div className="trainingProgramsPage flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="trainingProgramsHero" aria-labelledby="training-programs-title">
          <Image
            src="/images/training/training-programs-hero.jpg"
            alt="جلسة تدريب مؤسسية تجمع مسؤولين ومتخصصين حول طاولة الاجتماعات"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="trainingProgramsHero__image"
          />
          <Container className="trainingProgramsHero__inner">
            <div className="trainingProgramsHero__copy">
              <nav aria-label="مسار التنقل" className="trainingProgramsBreadcrumb">
                <ol>
                  <li><Link href="/services">الخدمات</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">البرامج التدريبية</li>
                </ol>
              </nav>
              <p className="trainingProgramsEyebrow">المحفظة التدريبية المتخصصة</p>
              <h1 id="training-programs-title">البرامج التدريبية المتخصصة</h1>
              <p className="trainingProgramsIntro">
                تعتزم قوام المسار تطوير محفظة تدريبية متنوعة، يمكن تقديمها بصورة برامج مستقلة أو مسارات مهنية متكاملة وفق احتياجات العملاء.
              </p>
              <div className="trainingProgramsHeroActions" aria-label="إجراءات البرامج التدريبية">
                <a
                  href="#training-tracks-title"
                  className="trainingProgramsHeroPrimary"
                >
                  استعرض المسارات
                  <ArrowLeft aria-hidden="true" size={19} />
                </a>
                <Link
                  href="/services/request-process"
                  className="trainingProgramsHeroSecondary"
                >
                  اطلب برنامجًا مخصصًا
                </Link>
              </div>
            </div>
            <aside className="trainingProgramsHeroStat" aria-label="محفظة البرامج التدريبية">
              <span className="trainingProgramsHeroStat__number">10</span>
              <span className="trainingProgramsHeroStat__label">مسارات تدريبية مقترحة</span>
            </aside>
          </Container>
          <div className="trainingProgramsHeroTransition" aria-hidden="true" />
        </section>

        <section className="trainingProgramsCatalog" aria-labelledby="training-tracks-title">
          <Container>
            <ScrollReveal className="trainingProgramsCatalogHeader">
              <div>
                <p>مسارات مقترحة</p>
                <h2 id="training-tracks-title">اختر المسار المهني المناسب</h2>
              </div>
              <span>10 مسارات تعليمية وتطويرية</span>
            </ScrollReveal>

            <div className="trainingProgramsGrid">
              {trainingTracks.map((track, index) => (
                <ScrollReveal
                  key={track.slug}
                  className={`trainingTrackReveal trainingTrackReveal--${index + 1}`}
                  delayMs={(index % 3) * 55}
                  variant="fade"
                >
                  <Link
                    href={`/training-programs/${track.slug}`}
                    className="trainingTrackCard"
                    aria-label={`استكشف مسار ${track.track}، ${track.specializations.length} برامج مقترحة`}
                  >
                    <div className="trainingTrackCard__media">
                      <TrainingTrackImage
                        src={track.image}
                        alt={track.imageAlt}
                        sizes="(min-width: 1280px) 389px, (min-width: 1024px) calc(33.333vw - 38px), (min-width: 768px) calc(50vw - 32px), calc(100vw - 32px)"
                      />
                      <span className="trainingTrackCard__index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="trainingTrackCard__body">
                      <h3>{track.track}</h3>
                      <p>{track.description}</p>
                      <div className="trainingTrackCard__footer">
                        <span>{track.specializations.length} برامج مقترحة</span>
                        <ArrowLeft aria-hidden="true" size={19} />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="trainingProgramsNote" aria-labelledby="training-note-title">
          <Container>
            <ScrollReveal className="trainingProgramsNote__grid">
              <div className="trainingProgramsNote__heading">
                <p>تصميم البرامج وفق الاحتياج</p>
                <h2 id="training-note-title">مسارات يمكن تطويرها بحسب الفئة المستهدفة</h2>
              </div>
              <div className="trainingProgramsNote__copy">
                <p>
                  وتُحدد مدة كل برنامج ومستواه ومخرجاته ومتطلبات المشاركة فيه بعد دراسة الفئة المستهدفة، مع إمكانية إعداد مسارات تأسيسية ومتقدمة وتخصصية.
                </p>
                <p>
                  كما يمكن تصميم برامج تطويرية ممتدة تتضمن تقييمًا قبليًا، وتدريبًا تطبيقيًا، ومهام عمل، وتقييمًا بعديًا، بما يتيح متابعة تطور الجدارات بصورة أكثر موضوعية.
                </p>
                <Link
                  href="/services/request-process"
                  className="trainingProgramsCta"
                >
                  اطلب تصميم برنامج تدريبي مخصص
                  <ArrowLeft aria-hidden="true" size={19} />
                </Link>
              </div>
            </ScrollReveal>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
