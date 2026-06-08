import { ChevronsLeft, ChevronRight, Rocket } from "lucide-react";
import { BitscaleLogo } from "@/components/ui/bitscale-logo";
import { getNavIcon } from "@/lib/icons";
import type { NavGroup } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  groups: NavGroup[];
}

export function SidebarNav({ groups }: SidebarNavProps) {
  return (
    <nav className="min-h-0 flex-1 overflow-y-auto px-2 pt-2">
      {groups.map((group) => (
        <div key={group.id} className="mb-2">
          <p className="px-3 py-2 text-xs font-medium text-zinc-400">
            {group.label}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = getNavIcon(item.icon);
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={cn(
                      "group mx-1 flex h-9 items-center gap-2 rounded-lg px-3 text-sm transition-colors",
                      item.active
                        ? "bg-[var(--accent-light)] font-medium text-[var(--accent)]"
                        : "text-zinc-500 hover:bg-zinc-50",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        item.active ? "text-[var(--accent)]" : "text-zinc-400",
                      )}
                      strokeWidth={1.75}
                    />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="flex h-5 shrink-0 items-center rounded-full bg-[var(--badge-warn)] px-1.5">
                        <Rocket
                          className="h-3 w-3 fill-amber-400 text-amber-500"
                          strokeWidth={2}
                        />
                      </span>
                    )}
                    {item.active && (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                        strokeWidth={1.75}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function SidebarFooter() {
  return (
    <div className="shrink-0 bg-[var(--surface-muted)]">
      <button
        type="button"
        className="flex w-full flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-zinc-100/60"
      >
        <div className="flex items-center justify-between">
          <BitscaleLogo size="sm" />
          <ChevronsLeft className="h-4 w-4 text-zinc-500" strokeWidth={1.75} />
        </div>
        <span className="text-xs text-zinc-500">Get Support at Bitscale</span>
      </button>
    </div>
  );
}
