import { X } from "lucide-react";
import { SidebarLogo } from "./SidebarLogo";
import { SidebarFooter, SidebarNav } from "./SidebarNav";
import { WorkspaceSwitcher } from "./WorkspaceSwitcher";
import type { NavGroup } from "@/types/navigation";
import type { Workspace } from "@/types/workspace";
import { cn } from "@/lib/utils";

interface SidebarProps {
  groups: NavGroup[];
  workspaces: Workspace[];
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({
  groups,
  workspaces,
  open = false,
  onClose,
}: SidebarProps) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 cursor-pointer bg-black/40 transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-dvh w-[var(--sidebar-width)] flex-col border-r border-[var(--border)] bg-white transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex items-center justify-between lg:block">
          <SidebarLogo />
          <button
            type="button"
            onClick={onClose}
            className="mr-3 rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <WorkspaceSwitcher workspaces={workspaces} />
        <SidebarNav groups={groups} />
        <SidebarFooter />
      </aside>
    </>
  );
}
