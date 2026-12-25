"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  companyInfo,
  organizationalDevelopmentSpecialty,
  qualificationConsultingFinancingSpecialty,
  trainingSpecialty,
} from "@/content";

export function ServicesHero() {
  const sceneRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    if (!scene || !stage) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frameId = 0;

    const updateScrollProgress = () => {
      frameId = 0;

      if (motionPreference.matches) {
        scene.style.setProperty("--services-box-y", "0px");
        scene.style.setProperty("--services-box-scale", "1");
        scene.classList.add("servicesSceneReady");
        return;
      }

      const sceneRect = scene.getBoundingClientRect();
      const scrollDistance = Math.max(1, scene.offsetHeight - stage.offsetHeight);
      const progress = Math.min(1, Math.max(0, -sceneRect.top / scrollDistance));
      const revealProgress = Math.min(1, progress / 0.24);
      const easedProgress = 1 - (1 - revealProgress) ** 3;

      scene.style.setProperty(
        "--services-box-y",
        `${((1 - easedProgress) * 0.35).toFixed(2)}rem`,
      );
      scene.style.setProperty(
        "--services-box-scale",
        (1.02 - easedProgress * 0.02).toFixed(3),
      );
      scene.classList.add("servicesSceneReady");
    };

    const requestProgressUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateScrollProgress);
    };

    requestProgressUpdate();
    window.addEventListener("scroll", requestProgressUpdate, { passive: true });
    window.addEventListener("resize", requestProgressUpdate);
    motionPreference.addEventListener("change", requestProgressUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestProgressUpdate);
      window.removeEventListener("resize", requestProgressUpdate);
      motionPreference.removeEventListener("change", requestProgressUpdate);
    };
  }, []);

  return (
    <section
      ref={sceneRef}
      aria-labelledby="services-page-title"
      className="servicesEditorialTrack relative z-[1]"
    >
      <div ref={stageRef} className="servicesEditorialStage sticky">
        <Container className="servicesEditorialFrame mx-auto flex h-full w-full max-w-[1280px] flex-col px-4 sm:px-6 lg:px-8">
          <div className="servicesEditorialHeading">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-wide text-gray sm:text-sm">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              خدماتنا
            </p>
            <h1
              id="services-page-title"
              className="servicesEditorialTitle max-w-full font-bold tracking-tight text-navy"
            >
              خدمات قوام المسار
            </h1>
          </div>

          <div className="servicesEditorialVisual relative isolate">
            <div className="servicesVisualArtwork absolute inset-0">
              <svg
                aria-hidden="true"
                viewBox="0 0 1440 620"
                className="servicesVisualSvg absolute inset-0 h-full w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid slice"
              >
                <path
                  d="M66 388C236 388 255 170 470 170C668 170 708 442 900 442C1076 442 1103 225 1375 225"
                  stroke="#0F4C81"
                  strokeOpacity=".24"
                  strokeWidth="2"
                />
                <path
                  d="M69 443C251 443 301 237 475 237C639 237 711 496 899 496C1085 496 1147 282 1372 282"
                  stroke="#14B8A6"
                  strokeOpacity=".48"
                  strokeWidth="2"
                />
                <path
                  d="M71 331C236 331 303 104 470 104C672 104 711 389 900 389C1096 389 1166 170 1373 170"
                  stroke="#D4AF37"
                  strokeOpacity=".56"
                  strokeWidth="1.5"
                  strokeDasharray="5 9"
                />
                <circle cx="470" cy="170" r="118" stroke="#0F4C81" strokeOpacity=".10" />
                <circle cx="470" cy="170" r="87" stroke="#14B8A6" strokeOpacity=".18" />
                <circle cx="900" cy="442" r="142" stroke="#0F4C81" strokeOpacity=".10" />
                <circle cx="900" cy="442" r="105" stroke="#D4AF37" strokeOpacity=".22" />
                <circle cx="470" cy="170" r="8" fill="#14B8A6" />
                <circle cx="900" cy="442" r="8" fill="#D4AF37" />
                <circle cx="1176" cy="170" r="5" fill="#0F4C81" fillOpacity=".52" />
                <path d="M72 548H1368" stroke="#0F4C81" strokeOpacity=".10" />
              </svg>
              <span aria-hidden="true" className="servicesVisualGrid" />
              <span aria-hidden="true" className="servicesVisualRule" />
            </div>

            <div className="servicesVisualLabels">
              <div className="servicesVisualLabel servicesVisualLabelOne">
                <span aria-hidden="true" className="servicesVisualLabelDot" />
                <span>{organizationalDevelopmentSpecialty.title}</span>
              </div>
              <div className="servicesVisualLabel servicesVisualLabelTwo">
                <span aria-hidden="true" className="servicesVisualLabelDot" />
                <span>{trainingSpecialty.title}</span>
              </div>
              <div className="servicesVisualLabel servicesVisualLabelThree">
                <span aria-hidden="true" className="servicesVisualLabelDot" />
                <span>{qualificationConsultingFinancingSpecialty.title}</span>
              </div>
            </div>

            <aside className="servicesEditorialContentBox">
              <p className="mb-2 text-xs font-bold tracking-wide text-turquoise-contrast">
                قوام المسار
              </p>
              <p className="text-sm leading-7 text-gray sm:text-base sm:leading-8">
                {companyInfo.natureOfBusiness}
              </p>
            </aside>
          </div>

          <a
            href="#main-services"
            className="servicesEditorialExplore group mt-4 inline-flex min-h-10 items-center gap-2 self-start text-sm font-bold text-navy transition-colors hover:text-turquoise-contrast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
          >
            استكشف التخصصات
            <ArrowDown
              aria-hidden="true"
              size={16}
              className="transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transition-none"
            />
          </a>
        </Container>
      </div>
    </section>
  );
}
