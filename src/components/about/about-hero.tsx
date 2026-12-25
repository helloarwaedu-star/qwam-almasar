import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { aboutHeroIntroduction } from "@/content";

export function AboutHero() {
  return (
    <section
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-[#F9FAFB] py-16 text-navy sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_22%,rgba(20,184,166,0.06),transparent_35%)]" />
        <div className="absolute inset-y-0 right-[7%] w-px bg-navy/[0.04]" />
      </div>

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-3xl">
          <p
            className="aboutHeroEyebrow mb-6 inline-flex items-center gap-3 text-sm font-bold tracking-wide text-navy sm:text-base"
          >
            <span aria-hidden="true" className="h-px w-9 bg-gold" />
            من نحن
            <span aria-hidden="true" className="text-gray/45">
              / قوام المسار
            </span>
          </p>
          <h1
            id="about-title"
            className="aboutHeroHeadline max-w-3xl text-[clamp(2.5rem,6.1vw,5.25rem)] font-bold leading-[1.35] tracking-tight text-navy"
          >
            نبني الرؤية،
            <span className="mt-1 block text-navy">
              ونرسم مسارات <span className="text-turquoise-contrast">التطور</span>
            </span>
          </h1>
          <p
            className="aboutHeroDescription mt-6 max-w-2xl text-base leading-8 text-gray sm:mt-8 sm:text-lg sm:leading-9"
          >
            {aboutHeroIntroduction}
          </p>
          <div
            className="aboutHeroActions mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row"
          >
            <Link
              href="/#contact-cta-title"
              className="aboutPrimaryButton inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border border-navy bg-navy px-7 font-semibold text-white hover:bg-dark-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
            >
              تواصل معنا
              <ArrowLeft
                aria-hidden="true"
                size={18}
                className="aboutButtonArrow"
              />
            </Link>
            <a
              href="#company-introduction"
              className="aboutSecondaryButton inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border border-navy/20 bg-white px-7 font-semibold text-navy hover:border-turquoise hover:bg-off-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            >
              اكتشف قوام المسار
              <ArrowDown aria-hidden="true" size={18} />
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="aboutHeroArt relative mx-auto flex aspect-[1.12] w-full max-w-[34rem] items-center justify-center overflow-hidden rounded-[1.75rem] border border-navy/[0.07] bg-white shadow-[0_8px_28px_rgba(10,51,87,0.06)]"
        >
          <span
            className="aboutHeroOrbit absolute -left-16 -top-16 size-64 rounded-full border border-gold/25 sm:size-80"
          />
          <span className="absolute -bottom-20 -right-10 size-64 rounded-full border border-turquoise/15 sm:size-80" />
          <span className="absolute inset-5 border border-dashed border-navy/[0.08] sm:inset-8" />
          <svg
            viewBox="0 0 520 420"
            className="relative z-10 h-[82%] w-[88%] overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M74 326C150 318 174 267 234 258C294 249 324 213 366 169C392 141 414 105 442 74"
              pathLength="1"
              stroke="#14B8A6"
              strokeWidth="4"
              strokeLinecap="round"
              className="aboutHeroPath"
            />
            <path
              d="M74 352C158 344 191 302 248 293C318 282 352 239 395 190"
              pathLength="1"
              stroke="#D4AF37"
              strokeOpacity=".65"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="aboutHeroPath"
            />
            <path
              d="M428 78L442 74L438 89"
              pathLength="1"
              stroke="#14B8A6"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="aboutHeroPath"
            />
            <path
              d="M82 326V278H112V326"
              fill="#0F4C81"
              fillOpacity=".92"
              className="aboutHeroMark"
            />
            <path
              d="M132 326V230H162V326"
              fill="#0F4C81"
              fillOpacity=".82"
              className="aboutHeroMark"
            />
            <path
              d="M182 326V190H212V326"
              fill="#0F4C81"
              fillOpacity=".72"
              className="aboutHeroMark"
            />
            <circle cx="366" cy="169" r="6" fill="#D4AF37" />
            <circle
              cx="366"
              cy="169"
              r="14"
              stroke="#D4AF37"
              strokeOpacity=".3"
            />
            <path
              d="M78 326H456"
              stroke="#0F4C81"
              strokeOpacity=".12"
              strokeWidth="1"
            />
          </svg>
          <span className="absolute bottom-7 right-7 text-xs font-semibold tracking-wide text-gray/65 sm:bottom-9 sm:right-9">
            مسار يتجه إلى الأمام
          </span>
        </div>
      </Container>
    </section>
  );
}
