import { Compass, Eye } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { mission, vision } from "@/content";

export function VisionMission() {
  return (
    <section
      aria-label="الرؤية والرسالة"
      className="overflow-hidden bg-white py-20 sm:py-28"
    >
      <Container>
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <ScrollReveal>
            <article className="aboutVisionCard flex h-full min-h-72 flex-col gap-7 p-7 sm:min-h-80 sm:p-10 lg:p-12">
              <div className="flex items-center gap-4">
                <span className="aboutVisionIcon flex size-14 shrink-0 items-center justify-center rounded-full sm:size-16">
                  <Eye aria-hidden="true" size={26} />
                </span>
                <h2 className="aboutVisionTitle text-lg font-bold sm:text-xl">
                  رؤيتنا
                </h2>
              </div>
              <p className="aboutVisionCopy text-base leading-8 sm:text-lg sm:leading-9">
                {vision}
              </p>
            </article>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <article className="aboutMissionCard flex h-full min-h-72 flex-col gap-7 p-7 sm:min-h-80 sm:p-10 lg:p-12">
              <div className="flex items-center gap-4">
                <span className="aboutMissionIcon flex size-14 shrink-0 items-center justify-center rounded-full sm:size-16">
                  <Compass aria-hidden="true" size={26} />
                </span>
                <h2 className="aboutMissionTitle text-lg font-bold sm:text-xl">
                  رسالتنا
                </h2>
              </div>
              <p className="aboutMissionCopy text-base leading-8 sm:text-lg sm:leading-9">
                {mission}
              </p>
            </article>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
