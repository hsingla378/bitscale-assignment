"use client";

import type { Ref } from "react";
import { Building2, Plus, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionPanelProps {
  onFindPeopleClick?: () => void;
  findPeopleTriggerRef?: Ref<HTMLButtonElement>;
  className?: string;
}

export function ActionPanel({
  onFindPeopleClick,
  findPeopleTriggerRef,
  className,
}: ActionPanelProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="text-xl font-semibold leading-7 tracking-[-0.2px] text-[#0A0A0A] sm:text-2xl sm:leading-8 sm:tracking-[-0.4px]">
          Welcome back, Tim!
        </h1>
        <p className="mt-1 text-sm leading-5 text-[#6B7280]">
          Here&apos;s your daily scoop on Bitscale!
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-2 min-[520px]:grid-cols-3 lg:flex lg:w-auto lg:shrink-0 lg:flex-wrap lg:items-center">
        <button
          type="button"
          className="inline-flex h-[34px] items-center justify-center gap-2 rounded-sm border border-[var(--border)] bg-white px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          <Building2 className="h-3.5 w-3.5 text-[#438361]" strokeWidth={3} />
          Find Companies
        </button>
        <button
          ref={findPeopleTriggerRef}
          type="button"
          onClick={onFindPeopleClick}
          className="inline-flex h-[34px] items-center justify-center gap-2 rounded-sm border border-[var(--border)] bg-white px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          <User className="h-3.5 w-3.5 text-[#8F65AF]" strokeWidth={3} />
          Find People
        </button>
        <button
          type="button"
          className="inline-flex h-[35px] items-center justify-center gap-2 rounded-sm bg-[var(--primary-button)] px-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          New Grid
        </button>
      </div>
    </div>
  );
}
