export type { NavGroup, NavItem } from "@/types/navigation";

export interface OnboardingTask {
  id: string;
  label: string;
  completed: boolean;
}

export interface GridRow {
  id: string;
  name: string;
  editedBy: string;
  avatarUrl?: string;
  lastEdited: string;
  starred: boolean;
  iconType:
    | "workbook"
    | "linkedin"
    | "salesnav"
    | "building"
    | "download"
    | "users"
    | "maps"
    | "google"
    | "hubspot"
    | "factors";
  indentLevel?: number;
  isExpanded?: boolean;
}

export interface FilterField {
  id: string;
  label: string;
  placeholder: string;
  icon: string;
}

export interface PersonLead {
  id: string;
  name: string;
  title: string;
  headline: string;
  linkedInUrl: string;
  company: string;
  companyUrl: string;
  companyHeadcount: string;
}

export type EnrichmentStepId =
  | "fetching-signals"
  | "scraping-intent"
  | "enriching-profiles";

export interface EnrichmentStep {
  id: EnrichmentStepId;
  label: string;
}

export type EnrichmentStatus = "idle" | "running" | "complete";
