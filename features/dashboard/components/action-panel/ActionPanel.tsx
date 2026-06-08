"use client";

import { Building2, Plus, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionPanelProps {
  onFindPeopleClick?: () => void;
  className?: string;
}

export function ActionPanel({ onFindPeopleClick, className }: ActionPanelProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="text-[22px] font-semibold leading-tight tracking-tight text-zinc-900">
          Welcome back, Tim!
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Here&apos;s your daily scoop on Bitscale!
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
        <button
          type="button"
          className="inline-flex h-[34px] items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          <Building2 className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.75} />
          Find Companies
        </button>
        <button
          type="button"
          onClick={onFindPeopleClick}
          className="inline-flex h-[34px] items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          <Users className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.75} />
          Find People
        </button>
        <button
          type="button"
          className="inline-flex h-[35px] items-center gap-2 rounded-lg bg-[var(--primary-button)] px-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          New Grid
        </button>
      </div>
    </div>
  );
}
