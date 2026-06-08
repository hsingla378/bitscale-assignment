import type { NavGroup } from "@/types/navigation";
import type { Workspace } from "@/types/workspace";
import type { FilterField, GridRow, OnboardingTask } from "../types";

export const workspaces: Workspace[] = [
  {
    id: "gtm-spaces",
    name: "GTM Spaces",
    email: "tim@bitscale.io",
    isDefault: true,
    members: [
      {
        id: "abhinay",
        name: "Abhinay",
        avatarUrl: "/images/profiles/Abhinay Bitscale.jpeg",
      },
      {
        id: "sanket",
        name: "Sanket",
        avatarUrl: "/images/profiles/Sanket Bitscale.jpeg",
      },
      {
        id: "yash",
        name: "Yash",
        avatarUrl: "/images/profiles/Yash Bitscale.png",
      },
    ],
  },
  {
    id: "himanshu-workspace",
    name: "himanshu's Workspace",
    email: "himanshu@qualti.io",
    members: [{ id: "himanshu", name: "himanshu" }],
  },
];

export const navGroups: NavGroup[] = [
  {
    id: "home",
    label: "Home",
    items: [
      { id: "dashboard", label: "My Dashboard", href: "#", icon: "layout-dashboard", active: true },
      { id: "playbooks", label: "Playbooks", href: "#", icon: "book", badge: "New", disabled: true },
      { id: "integrations", label: "Integrations", href: "#", icon: "intersect" },
    ],
  },
  {
    id: "other",
    label: "Other",
    items: [
      { id: "documentation", label: "Documnetation", href: "#", icon: "book-open" },
      { id: "settings", label: "Settings", href: "#", icon: "settings" },
    ],
  },
];

export const onboardingTasks: OnboardingTask[] = [
  { id: "1", label: "Create your data list", completed: true },
  { id: "2", label: "Connect an integration", completed: true },
  { id: "3", label: "Learn about BitAgent", completed: true },
  { id: "4", label: "Customise waterfall providers", completed: false },
];

export const gridRows: GridRow[] = [
  {
    id: "1",
    name: "Workbook - Testing design ideas for grid and workbook",
    editedBy: "Sam Taylor",
    avatarUrl: "/images/profiles/himanshu.webp",
    lastEdited: "06 Aug, 2025",
    starred: false,
    iconType: "workbook",
    isExpanded: true,
  },
  {
    id: "2",
    name: "LinkedIn",
    editedBy: "Chris Parker",
    avatarUrl: "/images/profiles/Abhinay Bitscale.jpeg",
    lastEdited: "06 Aug, 2025",
    starred: false,
    iconType: "linkedin",
    indentLevel: 1,
  },
  {
    id: "3",
    name: "Sales nav",
    editedBy: "Jone Doe",
    avatarUrl: "/images/profiles/Yash Bitscale.png",
    lastEdited: "06 Aug, 2025",
    starred: false,
    iconType: "salesnav",
    indentLevel: 1,
  },
  {
    id: "4",
    name: "find company",
    editedBy: "Alex Morgan",
    avatarUrl: "/images/profiles/Sanket Bitscale.jpeg",
    lastEdited: "06 Aug, 2025",
    starred: true,
    iconType: "building",
  },
  {
    id: "5",
    name: "import csv",
    editedBy: "Drew Wilson",
    avatarUrl: "/images/profiles/himanshu.webp",
    lastEdited: "06 Aug, 2025",
    starred: true,
    iconType: "download",
  },
  {
    id: "6",
    name: "Find people",
    editedBy: "Jone Doe",
    avatarUrl: "/images/profiles/Yash Bitscale.png",
    lastEdited: "06 Aug, 2025",
    starred: true,
    iconType: "users",
  },
  {
    id: "7",
    name: "Google maps",
    editedBy: "Jone Doe",
    avatarUrl: "/images/profiles/Yash Bitscale.png",
    lastEdited: "06 Aug, 2025",
    starred: false,
    iconType: "maps",
  },
  {
    id: "8",
    name: "google search results",
    editedBy: "Jone Doe",
    avatarUrl: "/images/profiles/Yash Bitscale.png",
    lastEdited: "06 Aug, 2025",
    starred: false,
    iconType: "google",
  },
  {
    id: "9",
    name: "factors",
    editedBy: "Jone Doe",
    avatarUrl: "/images/profiles/Yash Bitscale.png",
    lastEdited: "06 Aug, 2025",
    starred: false,
    iconType: "factors",
  },
  {
    id: "10",
    name: "Hubspot List - 10 (05 Aug 25)",
    editedBy: "Jone Doe",
    avatarUrl: "/images/profiles/Yash Bitscale.png",
    lastEdited: "06 Aug, 2025",
    starred: true,
    iconType: "hubspot",
  },
];

export const filterFields: FilterField[] = [
  {
    id: "keyword",
    label: "People Keyword",
    placeholder: "Enter single keyword here...",
    icon: "user-plus",
  },
  {
    id: "job-title",
    label: "Job Title",
    placeholder: "E.g: Manager, Software Engineer",
    icon: "briefcase",
  },
  {
    id: "company-website",
    label: "Company Website",
    placeholder: "Eg: google.com, linkedin.com",
    icon: "globe",
  },
  {
    id: "person-location",
    label: "Person Location",
    placeholder: "Eg: London, Great New York City",
    icon: "user",
  },
  {
    id: "company-location",
    label: "Company Location",
    placeholder: "E.g: United States, UAE",
    icon: "map-pin",
  },
  {
    id: "headcount",
    label: "Company Headcount",
    placeholder: "E.g: 11-50 , 10000+",
    icon: "users",
  },
  {
    id: "management",
    label: "Management Level",
    placeholder: "E.g: Owner, Founder",
    icon: "network",
  },
];
