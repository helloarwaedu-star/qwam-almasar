import type { Metadata } from "next";
import "./services-page.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesOverview } from "@/components/services/services-overview";
import { RequestProcessPreview } from "@/components/services/request-process-preview";

export const metadata: Metadata = {
  title: "الخدمات | قوام المسار للاستشارات المالية والإدارية",
  description:
    "تعرف على تخصصات قوام المسار في التطوير التنظيمي والموارد البشرية والتدريب والتأهيل والاستشارات والتمويل.",
};

export default function ServicesPage() {
  return (
    <div className="services-page flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ServicesHero />
        <ServicesOverview />
        <RequestProcessPreview />
      </main>
      <Footer />
    </div>
  );
}
