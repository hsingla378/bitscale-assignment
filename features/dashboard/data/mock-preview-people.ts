import type { EnrichmentStep, PersonLead } from "../types";

export const enrichmentSteps: EnrichmentStep[] = [
  { id: "fetching-signals", label: "Fetching signals" },
  { id: "scraping-intent", label: "Scraping intent" },
  { id: "enriching-profiles", label: "Enriching profiles" },
];

export const previewPeople: PersonLead[] = [
  {
    id: "p1",
    name: "Sarah Chen",
    title: "VP of Sales",
    headline: "Scaling GTM teams at high-growth SaaS companies",
    linkedInUrl: "linkedin.com/in/sarahchen",
    company: "NovaStack",
    companyUrl: "novastack.io",
    companyHeadcount: "51-200",
  },
  {
    id: "p2",
    name: "Marcus Rivera",
    title: "Head of Growth",
    headline: "Demand gen · PLG · Outbound automation",
    linkedInUrl: "linkedin.com/in/marcusrivera",
    company: "Pipeline Labs",
    companyUrl: "pipelinelabs.com",
    companyHeadcount: "11-50",
  },
  {
    id: "p3",
    name: "Priya Nair",
    title: "Founding SDR",
    headline: "Building signal-first outbound from zero",
    linkedInUrl: "linkedin.com/in/priyanair",
    company: "Bitscale",
    companyUrl: "bitscale.ai",
    companyHeadcount: "11-50",
  },
  {
    id: "p4",
    name: "James Okafor",
    title: "Revenue Operations Lead",
    headline: "CRM hygiene · enrichment · workflow automation",
    linkedInUrl: "linkedin.com/in/jamesokafor",
    company: "HubSync",
    companyUrl: "hubsync.co",
    companyHeadcount: "201-500",
  },
  {
    id: "p5",
    name: "Elena Volkov",
    title: "Director of Marketing",
    headline: "ABM · intent data · lifecycle campaigns",
    linkedInUrl: "linkedin.com/in/elenavolkov",
    company: "SignalPath",
    companyUrl: "signalpath.ai",
    companyHeadcount: "51-200",
  },
];
