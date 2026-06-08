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
  Book,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PiIntersectDuotone } from "react-icons/pi";
import type { IconType } from "react-icons";


const iconMap: Record<string, LucideIcon | IconType> = {
  "layout-dashboard": LayoutDashboard,
  "book": Book,
  intersect: PiIntersectDuotone,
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

export function getNavIcon(name: string): LucideIcon | IconType {
  return iconMap[name] ?? LayoutDashboard;
}
