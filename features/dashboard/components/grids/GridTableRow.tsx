"use client";

import { ChevronDown, ChevronRight, MoreHorizontal, Star } from "lucide-react";
import type { GridRow } from "../../types";
import { UserAvatar } from "@/components/ui/user-avatar";
import { cn } from "@/lib/utils";
import { GridIcon } from "./GridIcon";

interface GridTableRowProps {
  row: GridRow;
  onToggleStar?: (id: string) => void;
}

export function GridTableRow({ row, onToggleStar }: GridTableRowProps) {
  const indent = row.indentLevel ?? 0;
  const isParent = row.iconType === "workbook";
  const ExpandIcon = row.isExpanded ? ChevronDown : ChevronRight;

  return (
    <tr className="group border-b border-[var(--border)] transition-colors hover:bg-zinc-50/80">
      <td className="py-2.5 pl-0 pr-4">
        <div
          className="flex min-w-0 items-center gap-2"
          style={{ paddingLeft: `${indent * 20}px` }}
        >
          {isParent ? (
            <ExpandIcon
              className="h-3.5 w-3.5 shrink-0 text-zinc-400"
              strokeWidth={1.75}
            />
          ) : (
            <span className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <button
            type="button"
            aria-label={row.starred ? "Unstar grid" : "Star grid"}
            className="shrink-0 cursor-pointer"
            onClick={() => onToggleStar?.(row.id)}
          >
            <Star
              className={cn(
                "h-3.5 w-3.5 transition-colors duration-150",
                row.starred
                  ? "fill-amber-400 text-amber-400"
                  : "text-zinc-300 group-hover:text-zinc-400",
              )}
              strokeWidth={1.75}
            />
          </button>
          <GridIcon type={row.iconType} />
          <span className="truncate text-sm font-normal text-[#0A0A0A]">
            {row.name}
          </span>
        </div>
      </td>
      <td className="hidden whitespace-nowrap py-2.5 pr-4 md:table-cell">
        <div className="flex items-center gap-2">
          <UserAvatar name={row.editedBy} />
          <span className="text-sm text-zinc-700">{row.editedBy}</span>
        </div>
      </td>
      <td className="hidden whitespace-nowrap py-2.5 pr-4 text-sm text-zinc-600 md:table-cell">
        {row.lastEdited}
      </td>
      <td className="py-2 pr-4 text-right">
        <button
          type="button"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          aria-label="Row actions"
        >
          <MoreHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </td>
    </tr>
  );
}
