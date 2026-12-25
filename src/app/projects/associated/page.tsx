import type { Metadata } from "next";
import { ProjectCollectionPage } from "@/components/projects/project-collection-page";
import { projectsSectionContent } from "@/content";
import "../projects.css";

export const metadata: Metadata = {
  title: "النماذج المرتبطة بالشركة | قوام المسار",
  description: projectsSectionContent.associatedNotice,
};

export default function AssociatedProjectsPage() {
  return <ProjectCollectionPage kind="associated" />;
}
