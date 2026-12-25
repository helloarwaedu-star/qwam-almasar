import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { ProjectCard } from "@/components/projects/project-card";
import {
  allProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/content";
import "../projects.css";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProjectClassification(kind: "associated" | "proposed") {
  return kind === "associated"
    ? "نموذج مرتبط بالشركة"
    : "نموذج استشاري مقترح";
}

function getProjectDisclosure(kind: "associated" | "proposed") {
  return kind === "associated"
    ? "إدراج هذا النموذج بوصفه مرتبطًا لا يعني بالضرورة أن قوام المسار نفذه."
    : "هذا النموذج فكرة استشارية مقترحة وغير منفذة.";
}

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "العمل غير موجود | قوام المسار",
    };
  }

  const classification = getProjectClassification(project.kind);

  return {
    title: `${classification} | ${project.title} | قوام المسار`,
    description: `${getProjectDisclosure(project.kind)} ${project.shortDescription}`,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const relatedProjects = getRelatedProjects(project);
  const classification = getProjectClassification(project.kind);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="projectsExperience projectsExperience--detail flex-1"
      >
        <section
          className="projectDetailHero"
          aria-labelledby="project-detail-title"
        >
          <Container className="projectDetailHero__inner">
            <Link
              className="projectBackLink"
              href="/projects"
              aria-label="العودة إلى جميع الأعمال"
              title="العودة إلى جميع الأعمال"
            >
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <div className="projectDetailHero__copy">
              <span className="projectDetailHero__tag">{classification}</span>
              <h1 id="project-detail-title">{project.title}</h1>
              <p className="projectDetailHero__description">
                {project.shortDescription} {getProjectDisclosure(project.kind)}
              </p>
            </div>
          </Container>
        </section>

        <nav className="projectDetailNav" aria-label="أقسام تفاصيل العمل">
          <Container>
            <ol>
              <li><a href="#snapshot">ملخص العمل</a></li>
              <li><a href="#background">الخلفية والنطاق</a></li>
              <li><a href="#scope">نطاق العمل</a></li>
              <li><a href="#related">أعمال ذات صلة</a></li>
            </ol>
          </Container>
        </nav>

        <section id="snapshot" className="projectDetailSection">
          <Container>
            <ScrollReveal className="projectDetailSection__grid">
              <h2>ملخص العمل</h2>
              <dl className="projectSnapshot">
                <div>
                  <dt>اسم العمل</dt>
                  <dd>{project.title}</dd>
                </div>
                <div>
                  <dt>تصنيف النموذج</dt>
                  <dd>{classification}</dd>
                </div>
                {project.associatedEntity && (
                  <div>
                    <dt>الجهة المرتبطة بالمشروع</dt>
                    <dd>{project.associatedEntity}</dd>
                  </div>
                )}
                {project.sector && (
                  <div>
                    <dt>القطاع</dt>
                    <dd>{project.sector}</dd>
                  </div>
                )}
              </dl>
            </ScrollReveal>
          </Container>
        </section>

        <section id="background" className="projectDetailSection">
          <Container>
            <ScrollReveal className="projectDetailSection__grid">
              <h2>الخلفية والنطاق الاستشاري</h2>
              <p className="projectDetailSection__body">{project.shortDescription}</p>
            </ScrollReveal>
          </Container>
        </section>

        <section id="scope" className="projectDetailSection">
          <Container>
            <ScrollReveal className="projectDetailSection__grid">
              <h2>نطاق العمل</h2>
              <ul className="projectScopeList">
                {project.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ScrollReveal>
          </Container>
        </section>

        <section id="related" className="projectRelated">
          <Container>
            <ScrollReveal>
              <h2>أعمال ذات صلة</h2>
              <div className="projectRelated__grid">
                {relatedProjects.map((related, index) => (
                  <ProjectCard
                    key={related.slug}
                    project={related}
                    index={index}
                    listing
                  />
                ))}
              </div>
            </ScrollReveal>
          </Container>
        </section>

        <section className="projectCta">
          <Container className="projectCta__inner">
            <h2>للاستفسار عن خدمات مماثلة لطبيعة هذا العمل</h2>
            <Link
              href="https://wa.me/966557027854"
              target="_blank"
              rel="noopener noreferrer"
            >
              تواصل مع قوام المسار
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
