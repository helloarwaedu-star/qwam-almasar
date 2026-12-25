import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { AboutDetailCard } from "@/components/about/about-detail-card";
import { aboutMethodology, aboutMethodologyStages } from "@/content";

function formatArabicNumber(value: number) {
  return String(value)
    .padStart(2, "0")
    .replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);
}

export function Methodology() {
  return (
    <section
      aria-labelledby="about-methodology-title"
      className="overflow-hidden bg-off-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
            من التشخيص إلى التطوير
          </p>
          <h2
            id="about-methodology-title"
            className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl"
          >
            منهجية العمل
          </h2>
          <p className="mt-5 text-base leading-8 text-gray sm:text-lg sm:leading-9">
            {aboutMethodology}
          </p>
        </ScrollReveal>

        <ScrollReveal className="aboutTimelineReveal">
          <ol className="aboutTimeline grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutMethodologyStages.map((stage, index) => (
              <li key={stage.title} className="aboutTimelineStage">
                <ScrollReveal delayMs={(index % 3) * 80}>
                  <AboutDetailCard
                    title={stage.title}
                    details={[stage.description]}
                    className="flex min-h-28 flex-col p-4 sm:min-h-36 sm:p-6"
                  >
                    <span className="flex items-start gap-4">
                      <span className="aboutStageMarker relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-gold bg-white text-xs font-bold tabular-nums text-navy sm:size-10 sm:text-sm">
                        {formatArabicNumber(index + 1)}
                      </span>
                      <span className="min-w-0 pt-1">
                        <span className="block text-xs font-bold tracking-wide text-turquoise-contrast">
                          المرحلة {formatArabicNumber(index + 1)}
                        </span>
                        <span className="mt-2 block text-base font-bold leading-7 text-navy sm:text-lg sm:leading-8">
                          {stage.title}
                        </span>
                      </span>
                    </span>
                  </AboutDetailCard>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </Container>
    </section>
  );
}
