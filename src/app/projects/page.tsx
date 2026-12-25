import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { ProjectCard } from "@/components/projects/project-card";
import {
  allProjects,
  projectsSectionContent,
} from "@/content";
import "./projects.css";

export const metadata: Metadata = {
  title: "نماذج من المشروعات والدراسات الاستشارية | قوام المسار",
  description:
    "نماذج مرتبطة بالشركة وأفكار استشارية مقترحة غير منفذة؛ وارتباط النموذج لا يعني بالضرورة أن قوام المسار نفذه.",
};

export default function ProjectsPage() {
  const associated = allProjects.filter((project) => project.kind === "associated");
  const proposed = allProjects.filter((project) => project.kind === "proposed");

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="projectsExperience projectsExperience--catalog flex-1"
      >
        <section className="projectsHero" aria-labelledby="projects-title">
          <Image
            src="/images/projects/projects-hero.jpeg"
            alt="مخططات وتقارير مالية واستراتيجية على طاولة أمام أفق مدينة سعودية"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="projectsHero__image"
          />
          <Container className="projectsHero__inner">
            <div className="projectsHero__copy">
              <nav aria-label="مسار التنقل" className="projectsHeroBreadcrumb">
                <ol>
                  <li><Link href="/">الرئيسية</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">المشروعات والدراسات</li>
                </ol>
              </nav>
              <p className="projectsHeroEyebrow">المشروعات والدراسات الاستشارية</p>
              <h1 id="projects-title">{projectsSectionContent.title}</h1>
              <p className="projectsHeroIntro">{projectsSectionContent.introduction}</p>
              <div className="projectsHeroActions" aria-label="استكشاف نماذج المشروعات">
                <a href="#associated-projects" className="projectsHeroPrimary">
                  استعرض النماذج
                  <ArrowLeft aria-hidden="true" size={19} />
                </a>
                <a href="#proposed-projects" className="projectsHeroSecondary">
                  النماذج المقترحة
                </a>
              </div>
            </div>
            <aside className="projectsHeroStat" aria-label="إجمالي النماذج المعروضة">
              <span className="projectsHeroStat__number">
                {allProjects.length.toLocaleString("ar-SA")}
              </span>
              <span className="projectsHeroStat__label">نماذج مرتبطة ومقترحة</span>
            </aside>
          </Container>
          <div className="projectsHeroTransition" aria-hidden="true" />
        </section>

        <section
          id="associated-projects"
          className="projectsSection projectsSection--associated"
        >
          <Container>
            <ScrollReveal className="projectsSection__heading">
              <h2>نماذج مرتبطة بالشركة</h2>
              <p>{projectsSectionContent.associatedNotice}</p>
            </ScrollReveal>
            <div className="projectsGrid">
              {associated.map((project, index) => (
                <ScrollReveal key={project.slug} delayMs={index * 70}>
                  <ProjectCard project={project} listing />
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        <section
          id="proposed-projects"
          className="projectsSection projectsSection--proposed"
        >
          <Container>
            <ScrollReveal className="projectsSection__heading">
              <h2>نماذج استشارية مقترحة</h2>
              <p>{projectsSectionContent.proposedNotice}</p>
            </ScrollReveal>
            <div className="projectsGrid">
              {proposed.map((project, index) => (
                <ScrollReveal key={project.slug} delayMs={index * 70}>
                  <ProjectCard project={project} listing />
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        <section
          className="projectsValue"
          aria-labelledby="projects-value-title"
        >
          <Container>
            <div className="brandCtaFrame">
              <Image
                src="/images/home/cta-architecture.webp"
                alt=""
                fill
                sizes="(min-width: 1280px) 1216px, calc(100vw - 32px)"
                className="brandCtaBackgroundImage"
              />
              <div aria-hidden="true" className="brandCtaOverlay" />
              <ScrollReveal className="brandCtaPanel" variant="fade">
                <div className="brandCtaCopy">
                  <h2 id="projects-value-title" className="brandCtaTitle">
                    {projectsSectionContent.professionalValueTitle}
                  </h2>
                  {projectsSectionContent.professionalValueParagraphs.map((paragraph) => (
                    <p className="brandCtaDescription" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
