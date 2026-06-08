export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  badge?: string;
  active?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}
