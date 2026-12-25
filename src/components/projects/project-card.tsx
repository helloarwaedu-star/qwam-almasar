"use client";

import Link from "next/link";
import {
  ArrowUpLeft,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Goal,
  GraduationCap,
  HandHeart,
  Hotel,
  Megaphone,
  Network,
  ShieldCheck,
  TreePine,
} from "lucide-react";
import type { CSSProperties, PointerEvent } from "react";
import type { ProjectSnapshot } from "@/content/types";

interface ProjectCardProps {
  project: ProjectSnapshot;
  showDescription?: boolean;
  featured?: boolean;
  index?: number;
  listing?: boolean;
  homeStyle?: boolean;
}

export function ProjectCard({
  project,
  showDescription = true,
  featured = false,
  index = 0,
  listing = false,
  homeStyle = false,
}: ProjectCardProps) {
  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    event.currentTarget.style.setProperty("--project-tilt-x", `${(0.5 - y) * 5}deg`);
    event.currentTarget.style.setProperty("--project-tilt-y", `${(x - 0.5) * 7}deg`);
    event.currentTarget.style.setProperty("--project-light-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--project-light-y", `${y * 100}%`);
  }

  function handlePointerLeave(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.setProperty("--project-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--project-tilt-y", "0deg");
    event.currentTarget.style.setProperty("--project-light-x", "50%");
    event.currentTarget.style.setProperty("--project-light-y", "35%");
  }

  const style = {
    "--project-index": index,
  } as CSSProperties;

  const ProjectIcon = {
    campaign: Megaphone,
    leadership: GraduationCap,
    nature: TreePine,
    workforce: BriefcaseBusiness,
    charity: HandHeart,
    feasibility: ChartNoAxesCombined,
    strategy: Goal,
    governance: ShieldCheck,
    organization: Network,
    tourism: Hotel,
  }[project.visual];
  const projectNumber = `0${project.id}`.replace(
    /\d/g,
    (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)],
  );

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`projectCard projectCard--${project.visual}${featured ? " projectCard--featured" : ""}${listing ? " projectCard--listing" : ""}${homeStyle ? " projectCard--home" : ""}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`عرض تفاصيل ${project.title}`}
    >
      <span className="projectCard__light" aria-hidden="true" />
      <span className="projectCard__grid" aria-hidden="true" />
      <span className="projectCard__orbit" aria-hidden="true" />
      <span className="projectCard__scene" aria-hidden="true">
        <span className="projectCard__iconPlate">
          <ProjectIcon className="projectCard__icon" size={58} strokeWidth={1.5} />
        </span>
      </span>

      {homeStyle ? (
        <>
          <span className="projectCard__homeHeading">
            <span className="projectCard__homeIcon">
              <ProjectIcon aria-hidden="true" size={23} strokeWidth={1.8} />
            </span>
            <span className="projectCard__homeTitle">
              <span className="projectCard__tag">
                {project.kind === "associated" ? "نموذج مرتبط" : "نموذج مقترح"}
              </span>
              <h3>{project.title}</h3>
            </span>
            <span className="projectCard__number">{projectNumber}</span>
          </span>
          <span className="projectCard__homeDescription">
            {project.shortDescription}
          </span>
          <span className="projectCard__homeMeta">
            {project.associatedEntity
              ? `الجهة المرتبطة بالمشروع: ${project.associatedEntity}`
              : `القطاع: ${project.sector}`}
          </span>
          <span className="projectCard__homeReadMore">
            اقرأ المزيد
            <ArrowUpLeft aria-hidden="true" size={17} />
          </span>
        </>
      ) : (
        <>
          <span className="projectCard__top">
            <span className="projectCard__tag">
              {project.kind === "associated" ? "نموذج مرتبط" : "نموذج مقترح"}
            </span>
            <span className="projectCard__number">{projectNumber}</span>
          </span>

          <span className="projectCard__copy">
            <h3>{project.title}</h3>
            {showDescription && <p>{project.shortDescription}</p>}
            <span className="projectCard__meta">
              {project.associatedEntity
                ? `الجهة المرتبطة بالمشروع: ${project.associatedEntity}`
                : `القطاع: ${project.sector}`}
            </span>
          </span>

          <ArrowUpLeft
            aria-hidden="true"
            className="projectCard__arrow"
            size={22}
          />
        </>
      )}
    </Link>
  );
}
