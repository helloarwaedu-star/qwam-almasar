import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { RequestProcessExperience } from "./experience";
import "./request-process.css";

export const metadata: Metadata = {
  title: "آلية طلب الخدمات وتنفيذها | قوام المسار للاستشارات المالية والإدارية",
  description:
    "تتبنى قوام المسار آلية منظمة لإدارة العلاقة مع العملاء، تقوم على وضوح الإجراءات والالتزامات والمخرجات منذ مرحلة طلب الخدمة وحتى إغلاق المشروع.",
};

export default function RequestProcessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <RequestProcessExperience />
      </main>
      <Footer arabicNumerals />
    </div>
  );
}