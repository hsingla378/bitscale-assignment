import {
  BookOpen,
  Briefcase,
  Building2,
  Globe,
  Layers,
  LayoutDashboard,
  Link2,
  MapPin,
  Search,
  Settings,
  BookMarked,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  "book-closed": BookMarked,
  intersect: Link2,
  "book-open": BookOpen,
  settings: Settings,
  search: Search,
  briefcase: Briefcase,
  globe: Globe,
  user: User,
  "map-pin": MapPin,
  "building-2": Building2,
  users: Users,
  layers: Layers,
};

export function getNavIcon(name: string): LucideIcon {
  return iconMap[name] ?? LayoutDashboard;
}
