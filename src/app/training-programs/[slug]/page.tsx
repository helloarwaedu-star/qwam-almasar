import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { TrainingTrackImage } from "@/components/training/training-track-image";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { trainingTracks } from "@/content";
import "../training-programs.css";

type TrainingTrackPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return trainingTracks.map((track) => ({ slug: track.slug }));
}

export async function generateMetadata({
  params,
}: TrainingTrackPageProps): Promise<Metadata> {
  const { slug } = await params;
  const track = trainingTracks.find((item) => item.slug === slug);

  if (!track) {
    return { title: "المسار غير موجود | قوام المسار" };
  }

  return {
    title: `${track.track} | البرامج التدريبية | قوام المسار`,
    description: track.description,
  };
}

export default async function TrainingTrackDetailPage({
  params,
}: TrainingTrackPageProps) {
  const { slug } = await params;
  const trackIndex = trainingTracks.findIndex((item) => item.slug === slug);
  if (trackIndex < 0) notFound();

  const track = trainingTracks[trackIndex];
  const previousTrack =
    trainingTracks[(trackIndex - 1 + trainingTracks.length) % trainingTracks.length];
  const nextTrack = trainingTracks[(trackIndex + 1) % trainingTracks.length];

  return (
    <div className="trainingProgramsPage flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="trainingTrackDetailHero" aria-labelledby="training-track-title">
          <Container className="trainingTrackDetailHero__inner">
            <div className="trainingTrackDetailHero__copy">
              <nav aria-label="مسار التنقل" className="trainingProgramsBreadcrumb">
                <ol>
                  <li><Link href="/training-programs">البرامج التدريبية</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">{track.track}</li>
                </ol>
              </nav>
              <p className="trainingProgramsEyebrow">
                المسار {String(trackIndex + 1).padStart(2, "0")}
              </p>
              <h1 id="training-track-title">{track.track}</h1>
              <p>{track.description}</p>
              <span className="trainingTrackDetailCount">
                {track.specializations.length} برامج مقترحة
              </span>
            </div>
            <TrainingTrackImage
              src={track.image}
              alt={track.imageAlt}
              highPriority
              sizes="(min-width: 1280px) 646px, (min-width: 1024px) 50vw, (min-width: 768px) 48vw, 100vw"
              className="trainingTrackDetailHero__image"
            />
          </Container>
        </section>

        <section className="trainingTrackPrograms" aria-labelledby="training-track-programs-title">
          <Container>
            <ScrollReveal className="trainingTrackPrograms__header">
              <p>البرامج المقترحة ضمن المسار</p>
              <h2 id="training-track-programs-title">محاور المسار</h2>
            </ScrollReveal>
            <ol className="trainingTrackPrograms__list">
              {track.specializations.map((specialization, index) => (
                <li key={specialization}>
                  <ScrollReveal
                    className="trainingTrackProgram"
                    delayMs={(index % 3) * 45}
                    variant="fade"
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{specialization}</h3>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="trainingTrackDetailNote" aria-label="تنبيه تصميم البرامج">
          <Container className="trainingTrackDetailNote__inner">
            <p>
              تُحدد مدة كل برنامج ومستواه ومخرجاته ومتطلبات المشاركة فيه بعد دراسة الفئة المستهدفة.
            </p>
            <Link href="/services/request-process">
              اطلب تصميم مسار تدريبي مخصص
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
          </Container>
        </section>

        <nav className="trainingTrackPagination" aria-label="التنقل بين مسارات التدريب">
          <Container className="trainingTrackPagination__inner">
            <Link href={`/training-programs/${previousTrack.slug}`}>
              <ArrowRight aria-hidden="true" size={18} />
              <span>
                <small>المسار السابق</small>
                {previousTrack.track}
              </span>
            </Link>
            <Link href={`/training-programs/${nextTrack.slug}`}>
              <span>
                <small>المسار التالي</small>
                {nextTrack.track}
              </span>
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
          </Container>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
