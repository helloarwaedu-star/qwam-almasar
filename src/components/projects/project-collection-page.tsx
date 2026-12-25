import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { allProjects, projectsSectionContent } from "@/content";

type ProjectKind = "associated" | "proposed";

const collectionContent: Record<
  ProjectKind,
  { title: string; notice: string; sectionClass: string }
> = {
  associated: {
    title: "النماذج المرتبطة بالشركة",
    notice: projectsSectionContent.associatedNotice,
    sectionClass: "projectsSection--associated",
  },
  proposed: {
    title: "النماذج الاستشارية المقترحة",
    notice: projectsSectionContent.proposedNotice,
    sectionClass: "projectsSection--proposed",
  },
};

export function ProjectCollectionPage({ kind }: { kind: ProjectKind }) {
  const content = collectionContent[kind];
  const projects = allProjects.filter((project) => project.kind === kind);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="projectsExperience projectsExperience--collection flex-1"
      >
        <section
          className="projectsHero projectsHero--collection"
          aria-labelledby="project-collection-title"
        >
          <Container className="projectsHero__inner">
            <div className="projectsHero__copy">
              <h1 id="project-collection-title">{content.title}</h1>
              <p className="projectsHeroIntro">
                {projectsSectionContent.introduction}
              </p>
            </div>
            <div className="projectsHero__mark" aria-hidden="true">
              <span />
            </div>
          </Container>
        </section>

        <section className={`projectsSection ${content.sectionClass}`}>
          <Container>
            <ScrollReveal className="projectsSection__heading">
              <h2>{content.title}</h2>
              <p>{content.notice}</p>
            </ScrollReveal>
            <div className="projectsGrid">
              {projects.map((project, index) => (
                <ScrollReveal key={project.slug} delayMs={index * 70}>
                  <ProjectCard project={project} listing />
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
