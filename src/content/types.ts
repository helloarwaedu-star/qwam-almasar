/**
 * أنواع TypeScript للمحتوى الثابت
 * تعريفات مشتركة لضمان النوع الآمن (Type Safety) عبر التطبيق
 */

export interface ServiceItem {
  title: string;
  services: string[];
}

export interface TrainingTrack {
  slug: string;
  track: string;
  description: string;
  image: string;
  imageAlt: string;
  specializations: string[];
}

export interface AssociatedProject {
  id: number;
  slug?: string;
  title: string;
  associatedEntity?: string;
  sector?: string;
  description: string;
}

export interface ProposedConsultingModel {
  id: number;
  slug?: string;
  title: string;
  sector: string;
  description: string;
}

export type ProjectKind = "associated" | "proposed";

export interface ProjectSnapshot {
  id: number;
  slug: string;
  title: string;
  kind: ProjectKind;
  sector?: string;
  associatedEntity?: string;
  shortDescription: string;
  scope: string[];
  relatedSlugs: string[];
  visual: "campaign" | "leadership" | "nature" | "workforce" | "charity" | "feasibility" | "strategy" | "governance" | "organization" | "tourism";
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  founder: string;
  founderTitle: string;
  natureOfBusiness: string;
  objective: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface FounderProfile {
  shortName: string;
  specialization: string;
  shortBiography: string[];
  detailedBiography: string[];
}

export interface MethodologyStage {
  title: string;
}

export interface GoalItem {
  goal: string;
}

export interface StrategicGoal {
  title: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  domain: string;
  phone: string;
  whatsapp: string;
  logo: string;
  address: string | null;
  workingHours: string | null;
}

export interface SocialLinks {
  twitter: string | null;
  linkedin: string | null;
  instagram: string | null;
  youtube: string | null;
}

export type ServiceSpecialtyId =
  | "organizational-development"
  | "training"
  | "qualification-consulting-financing"
  | "consulting-services";

export type ServiceCategoryId =
  | "qualification-and-classification"
  | "financial-and-financing-consulting"
  | "compliance-and-organizational-development"
  | "planning-and-investment-studies"
  | "consulting-management-strategy"
  | "consulting-financial-feasibility"
  | "consulting-governance-risk"
  | "consulting-organizational-development-training";

export interface ServiceMethodologyStage {
  title: string;
  description: string;
}

export interface ServiceSubservice {
  title: string;
  slug: string;
  description: string;
  categoryId?: ServiceCategoryId;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  introduction?: string;
  expectedOutputs?: string[];
  services: ServiceSubservice[];
}

export interface ServiceSpecialty {
  id: ServiceSpecialtyId;
  title: string;
  introduction: string;
  servicesHeading?: string;
  closingParagraph?: string;
  services?: ServiceSubservice[];
  categories?: ServiceCategory[];
  subspecialties?: ServiceCategory[];
  methodology?: ServiceMethodologyStage[];
  closingStatement?: string;
  closingTagline?: string;
}