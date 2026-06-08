import { ChevronsLeft, ChevronRight, ChevronUp, Rocket } from "lucide-react";
import { BitscaleLogo } from "@/components/ui/bitscale-logo";
import { getNavIcon } from "@/lib/icons";
import type { NavGroup } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  groups: NavGroup[];
}

export function SidebarNav({ groups }: SidebarNavProps) {
  return (
    <nav className="min-h-0 flex-1 overflow-y-auto py-2 px-1 flex flex-col gap-3">
      {groups.map((group) => (
        <div key={group.id} className="mb-2">
          <p className="px-3 py-2 text-xs font-medium text-[#6B7280]">
            {group.label}
          </p>
          <ul className="space-y-0.5 flex flex-col">
            {group.items.map((item) => {
              const Icon = getNavIcon(item.icon);
              const isDisabled = item.disabled && !item.active;

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-disabled={isDisabled || undefined}
                    onClick={
                      isDisabled
                        ? (event) => {
                            event.preventDefault();
                          }
                        : undefined
                    }
                    className={cn(
                      "group mx-1 flex h-9 items-center gap-2 rounded-sm px-3 text-sm transition-colors",
                      item.active
                        ? "bg-[#F3F4F6] font-medium text-[var(--accent)]"
                        : isDisabled
                          ? "cursor-not-allowed text-zinc-400 hover:bg-transparent"
                          : "#1F2A37 hover:bg-zinc-50",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 text-[13px]",
                        item.active
                          ? "text-[var(--accent)]"
                          : isDisabled
                            ? "text-[#9CA3AF]"
                            : "text-[#6B7280]",
                      )}
                      strokeWidth={1.75}
                    />
                    <span className="flex-1 truncate text-[13px]">{item.label}</span>
                    {item.badge && (
                      <span className="flex h-5 shrink-0 items-center rounded-full bg-[#FBF3DB] px-1.5">
                        <Rocket
                          className="h-3 w-6 text-[#CB912E]"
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
    <div className="shrink-0 bg-[var(--surface-muted)] p-2">
      <button
        type="button"
        className="flex w-full flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-zinc-100/60"
      >
        <div className="flex items-center justify-between">
          <BitscaleLogo size="sm" />
          <ChevronUp className="h-4 w-4 text-[#1F2A37]"  />
        </div>
        <span className="text-xs text-[#1F2A37]">Get Support at Bitscale</span>
      </button>
    </div>
  );
}
