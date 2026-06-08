import { ChevronsUpDown } from "lucide-react";
import { BitscaleLogo } from "@/components/ui/bitscale-logo";

export function SidebarLogo() {
  return (
    <div className="flex h-[55px] shrink-0 items-center border-b border-[var(--border)] px-4">
      <BitscaleLogo />
    </div>
  );
}

interface WorkspaceSwitcherProps {
  name: string;
}

export function WorkspaceSwitcher({ name }: WorkspaceSwitcherProps) {
  return (
    <button
      type="button"
      className="flex h-12 w-full shrink-0 items-center gap-2.5 border-b border-[var(--border)] px-4 transition-colors hover:bg-zinc-50/80"
    >
      <div
        className="h-6 w-6 shrink-0 overflow-hidden rounded-full bg-[#c9a88e]"
        aria-hidden="true"
      >
        <div className="h-full w-full bg-gradient-to-b from-[#a67c52] via-[#c49a6c] to-[#8b6340]" />
      </div>
      <span className="min-w-0 flex-1 truncate text-left text-sm font-medium text-zinc-800">
        {name}
      </span>
      <ChevronsUpDown className="h-4 w-4 shrink-0 text-zinc-400" strokeWidth={1.75} />
    </button>
  );
}
