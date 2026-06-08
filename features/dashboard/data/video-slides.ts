export interface VideoSlide {
  id: string;
  videoId: string;
  url: string;
  title: string;
  description: string;
  posted: string;
}

function youtubeThumbnail(videoId: string) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export const videoSlides: VideoSlide[] = [
  {
    id: "hubspot-crm-cleanup",
    videoId: "cLSfyjEaQJg",
    url: "https://youtu.be/cLSfyjEaQJg",
    title: "CRM Cleanup - Contact Level | Playbooks | HubSpot | Data Enrichments",
    description:
      "Learn how to clean up contact-level CRM data with HubSpot playbooks and Bitscale data enrichments.",
    posted: "On Bitscale YouTube",
  },
  {
    id: "vlookup-bitscale",
    videoId: "OwO9Ls84NZc",
    url: "https://youtu.be/OwO9Ls84NZc",
    title: "Vlookup on Bitscale | Data Toolkit | Combine Leads | Enrich Data",
    description:
      "Use Vlookup in Bitscale's data toolkit to combine leads and enrich your datasets in one workflow.",
    posted: "On Bitscale YouTube",
  },
  {
    id: "google-sheets-integration",
    videoId: "gLe2_Zavwa4",
    url: "https://youtu.be/gLe2_Zavwa4",
    title:
      "Bitscale to Google Sheets | Integrations | Data Enrichment | Google Workspace",
    description:
      "Connect Bitscale to Google Sheets to sync integrations and run data enrichment in your workspace.",
    posted: "On Bitscale YouTube",
  },
  {
    id: "salesnav-import",
    videoId: "CvUq_XfvnCM",
    url: "https://youtu.be/CvUq_XfvnCM",
    title: "Import Data from Salesnav on Bitscale",
    description:
      "Import leads directly from Sales Navigator into Bitscale and start enriching in minutes.",
    posted: "On Bitscale YouTube",
  },
];

export function getYoutubeThumbnail(videoId: string) {
  return youtubeThumbnail(videoId);
}
