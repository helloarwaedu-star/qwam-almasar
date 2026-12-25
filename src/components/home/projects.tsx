import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { allProjects, projectsSectionContent } from "@/content";
import { ProjectCard } from "@/components/projects/project-card";

const homeProjectSlugs = [
  "medina-awareness-campaigns-2024",
  "medina-border-forces-leadership-programs",
  "commercial-service-complex-feasibility-study",
  "service-establishment-strategic-operational-plan",
];

const homeProjects = homeProjectSlugs
  .map((slug) => allProjects.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

export function Projects() {
  return (
    <section
      id="projects-title"
      aria-labelledby="projects-heading"
      className="overflow-hidden bg-white py-20 sm:py-28"
    >
      <Container>
        <ScrollReveal className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 text-sm font-bold tracking-wide text-turquoise-contrast">
              نماذج مختارة
            </p>
            <h2
              id="projects-heading"
              className="text-[32px] font-bold leading-tight text-navy sm:text-[40px] lg:text-[44px]"
            >
              نماذج من المشروعات والدراسات الاستشارية
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-gray">
            {projectsSectionContent.homeIntroduction}
          </p>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {homeProjects.map((project, index) => (
            <ScrollReveal key={project.slug} delayMs={index * 90}>
              <ProjectCard
                project={project}
                homeStyle
                index={index}
              />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-lg border border-navy bg-white px-5 py-3 font-semibold text-navy shadow-[0_6px_18px_rgba(10,51,87,0.12)] transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-turquoise hover:bg-off-white hover:shadow-[0_12px_26px_rgba(10,51,87,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none"
          >
            عرض جميع الأعمال
            <ArrowLeft
              aria-hidden="true"
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </ScrollReveal>
      </Container>
    </section>
  );
}
