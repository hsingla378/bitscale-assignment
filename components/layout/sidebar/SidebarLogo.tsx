import { BitscaleLogo } from "@/components/ui/bitscale-logo";

export function SidebarLogo() {
  return (
    <div className="flex h-[55px] shrink-0 items-center border-b border-[var(--border)] px-4">
      <BitscaleLogo />
    </div>
  );
}
