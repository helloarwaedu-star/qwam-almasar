import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Briefcase,
  Calculator,
  ClipboardList,
  Cpu,
  GraduationCap,
  Search,
  Target,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { trainingNote, trainingTracks } from "@/content";

const trackNumberFormatter = new Intl.NumberFormat("ar-SA", {
  minimumIntegerDigits: 2,
  useGrouping: false,
});

const hoverOnlyClasses = [
  "transition-[max-width,max-height,opacity,transform,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "[@media(hover:hover)_and_(min-width:1024px)]:max-h-0",
  "[@media(hover:hover)_and_(min-width:1024px)]:max-w-0",
  "[@media(hover:hover)_and_(min-width:1024px)]:overflow-hidden",
  "[@media(hover:hover)_and_(min-width:1024px)]:border-transparent",
  "[@media(hover:hover)_and_(min-width:1024px)]:px-0",
  "[@media(hover:hover)_and_(min-width:1024px)]:py-0",
  "[@media(hover:hover)_and_(min-width:1024px)]:opacity-0",
  "[@media(hover:hover)_and_(min-width:1024px)]:translate-y-1",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-hover:max-h-12",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-hover:max-w-xs",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-hover:border-white/25",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-hover:px-2.5",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-hover:py-1",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-hover:opacity-100",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-hover:translate-y-0",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-visible:max-h-12",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-visible:max-w-xs",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-visible:border-white/25",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-visible:px-2.5",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-visible:py-1",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-visible:opacity-100",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-visible:translate-y-0",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-within:max-h-12",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-within:max-w-xs",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-within:border-white/25",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-within:px-2.5",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-within:py-1",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-within:opacity-100",
  "[@media(hover:hover)_and_(min-width:1024px)]:group-focus-within:translate-y-0",
].join(" ");

const trackIcons: Record<string, LucideIcon> = {
  "القيادة والإدارة": Users,
  "التخطيط الاستراتيجي": Target,
  "الموارد البشرية": UserCheck,
  "الجودة والتميز": Award,
  "الإدارة المالية": Calculator,
  "إدارة المشاريع": Briefcase,
  "المهارات الإدارية": ClipboardList,
  "التحول الرقمي": Cpu,
  "البحث والدراسات": Search,
  "ريادة الأعمال": GraduationCap,
};

const trackImages: Record<string, string> = {
  "القيادة والإدارة": "/images/home/training-leadership.webp",
  "التخطيط الاستراتيجي": "/images/home/training-strategy.webp",
  "الموارد البشرية": "/images/home/training-hr.webp",
  "الجودة والتميز": "/images/home/training-quality.webp",
  "الإدارة المالية": "/images/home/training-finance.webp",
  "إدارة المشاريع": "/images/home/training-projects.webp",
};

export function TrainingPrograms() {
  const featuredTracks = trainingTracks.slice(0, 6);

  return (
    <section
      id="training-title"
      aria-labelledby="training-heading"
      className="overflow-hidden bg-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              بناء القدرات
            </p>
            <h2
              id="training-heading"
              className="text-[32px] font-bold leading-tight text-navy sm:text-[40px] lg:text-[44px]"
            >
              برامج تدريبية لمسارات متنوعة
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-gray">
            مسارات تدريبية تغطي احتياجات التطوير المهني والمؤسسي، بتصميم علمي.
          </p>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {featuredTracks.map((track, index) => {
            const Icon = trackIcons[track.track] ?? GraduationCap;
            const image = trackImages[track.track];
            const featured = index === 0;
            const compact = index === 1 || index === 2;
            const layoutClass = featured
              ? "min-h-[360px] md:col-span-2 md:min-h-[380px] lg:col-span-7 lg:row-span-2 lg:min-h-[480px]"
              : compact
                ? "min-h-[320px] md:min-h-[300px] lg:col-span-5 lg:min-h-[250px]"
                : "min-h-[320px] md:min-h-[300px] lg:col-span-4 lg:min-h-[270px]";

            return (
              <ScrollReveal
                key={track.track}
                className={`h-full ${layoutClass}`}
                delayMs={(index % 3) * 90}
                variant="fade"
              >
                <Link
                  href="#contact-cta-title"
                  aria-label={`استفسر عن برنامج ${track.track}`}
                  className="group relative isolate block h-full min-h-[inherit] overflow-hidden rounded-xl border border-white/25 bg-dark-navy text-right text-white shadow-[0_16px_38px_rgba(10,51,87,0.24)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_58px_rgba(10,51,87,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes={
                      featured
                        ? "(min-width: 1280px) 701px, (min-width: 1024px) calc(58.333vw - 45px), (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)"
                        : compact
                          ? "(min-width: 1280px) 495px, (min-width: 1024px) calc(41.667vw - 39px), (min-width: 768px) calc(50vw - 32px), calc(100vw - 32px)"
                          : "(min-width: 1280px) 393px, (min-width: 1024px) calc(33.333vw - 35px), (min-width: 768px) calc(50vw - 32px), calc(100vw - 32px)"
                    }
                    className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-dark-navy via-dark-navy/70 to-dark-navy/10 transition-colors duration-500 group-hover:from-dark-navy group-hover:via-dark-navy/85 group-hover:to-dark-navy/25"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7 lg:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <span className="border border-white/30 bg-dark-navy/35 px-3 py-1.5 text-xs font-bold tracking-widest text-white/90 backdrop-blur-sm">
                        مسار {trackNumberFormatter.format(index + 1)}
                      </span>
                      <span className="inline-flex size-11 items-center justify-center rounded-lg border border-white/35 bg-white/10 text-white transition-[background-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:bg-gold group-hover:text-dark-navy motion-reduce:transition-none">
                        <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
                      </span>
                    </div>

                    <div className="max-w-2xl">
                      <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                        {track.track}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/80">
                        مجالات التخصص
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {track.specializations.map((specialization, detailIndex) => (
                          <li
                            key={specialization}
                            className={`border border-white/25 bg-white/10 px-2.5 py-1 text-sm leading-6 text-white/90 ${detailIndex > 1 ? hoverOnlyClasses : ""}`}
                          >
                            {specialization}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold transition-colors group-hover:text-white">
                        استفسر عن البرنامج
                        <ArrowLeft
                          aria-hidden="true"
                          size={16}
                          className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-gray/15 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-3xl text-base leading-7 text-gray">{trainingNote}</p>
          <Link
            href="#contact-cta-title"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-lg border border-navy bg-navy px-5 py-3 font-semibold text-white shadow-[0_8px_22px_rgba(10,51,87,0.2)] transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-dark-navy hover:bg-dark-navy hover:shadow-[0_14px_30px_rgba(10,51,87,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none"
          >
            اكتشف البرامج التدريبية
            <ArrowLeft
              aria-hidden="true"
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
