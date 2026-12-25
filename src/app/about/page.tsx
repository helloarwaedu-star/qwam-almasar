import type { Metadata } from "next";
import "./about-page.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AboutCTA } from "@/components/about/about-cta";
import { AboutHero } from "@/components/about/about-hero";
import { CommunityResponsibility } from "@/components/about/community-responsibility";
import { CompanyAndFounder } from "@/components/about/company-and-founder";
import { FutureDirections } from "@/components/about/future-directions";
import { Methodology } from "@/components/about/methodology";
import { ProfessionalPartnerships } from "@/components/about/professional-partnerships";
import { StrategicGoals } from "@/components/about/strategic-goals";
import { ValueAdded } from "@/components/about/value-added";
import { Values } from "@/components/about/values";
import { VisionMission } from "@/components/about/vision-mission";

export const metadata: Metadata = {
  title: "من نحن | قوام المسار للاستشارات المالية والإدارية",
  description:
    "تعرّف على قوام المسار، ورؤيتها ورسالتها، وخبرة مؤسسها ومنهجية عملها.",
};

export default function AboutPage() {
  return (
    <div className="about-page flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <AboutHero />
        <CompanyAndFounder />
        <VisionMission />
        <FutureDirections />
        <StrategicGoals />
        <ProfessionalPartnerships />
        <Values />
        <ValueAdded />
        <CommunityResponsibility />
        <Methodology />
        <AboutCTA />
      </main>
      <Footer />
    </div>
  );
}
