import type { Metadata } from "next";
import { ProjectCollectionPage } from "@/components/projects/project-collection-page";
import "../projects.css";

export const metadata: Metadata = {
  title: "النماذج الاستشارية المقترحة | قوام المسار",
  description:
    "استعرض النماذج الاستشارية المقترحة، وهي أفكار استشارية وليست مشروعات منفذة.",
};

export default function ProposedProjectsPage() {
  return <ProjectCollectionPage kind="proposed" />;
}
