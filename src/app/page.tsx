import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Introduction } from "@/app/introduction";
import { OurServices } from "@/components/home/our-services";
import { SectorsAndAudiences } from "@/components/home/sectors-and-audiences";
import { WhyQawam } from "@/components/home/why-qawam";
import { Methodology } from "@/components/home/methodology";
import { TrainingPrograms } from "@/components/home/training-programs";
import { Projects } from "@/components/home/projects";
import { CTA } from "@/components/home/cta";
import "./projects/projects.css";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Hero />
        <Introduction />
        <OurServices />
        <SectorsAndAudiences />
        <WhyQawam />
        <Methodology />
        <Projects />
        <TrainingPrograms />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}