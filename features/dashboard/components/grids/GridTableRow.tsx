"use client";

import { ChevronDown, ChevronRight, MoreHorizontal, Star } from "lucide-react";
import type { GridRow } from "../../types";
import { UserAvatar } from "@/components/ui/user-avatar";
import { cn } from "@/lib/utils";
import { GridIcon } from "./GridIcon";

interface GridTableRowProps {
  row: GridRow;
  onToggleStar?: (id: string) => void;
  onToggleExpand?: (id: string) => void;
}

export function GridTableRow({
  row,
  onToggleStar,
  onToggleExpand,
}: GridTableRowProps) {
  const indent = row.indentLevel ?? 0;
  const isParent = row.iconType === "workbook";
  const ExpandIcon = row.isExpanded ? ChevronDown : ChevronRight;
  const expandSlotClass =
    indent > 0 ? "h-4 w-4 shrink-0" : "h-5 w-5 shrink-0";

  return (
    <tr
      className={cn(
        "group h-11 border-b border-[#ECEFF3] transition-colors hover:bg-[#F7F8FA]",
        Number(row.id) <= 3 && "bg-[#F8F9FB]",
      )}
    >
      <td className="pl-3 pr-3 md:pl-4 md:pr-4">
        <div
          className="flex min-w-0 items-center gap-2.5"
          style={{ paddingLeft: `${indent * 22}px` }}
        >
          {isParent ? (
            <button
              type="button"
              onClick={() => onToggleExpand?.(row.id)}
              aria-label={row.isExpanded ? "Collapse workbook" : "Expand workbook"}
              aria-expanded={row.isExpanded ?? false}
              className={cn(
                "inline-flex items-center justify-center rounded text-[#253041] transition-colors hover:bg-[#EEF1F5]",
                expandSlotClass,
              )}
            >
              <ExpandIcon className="h-4 w-4" strokeWidth={2.2} />
            </button>
          ) : (
            <span className={expandSlotClass} aria-hidden="true" />
          )}
          <button
            type="button"
            aria-label={row.starred ? "Unstar grid" : "Star grid"}
            className="shrink-0 cursor-pointer"
            onClick={() => onToggleStar?.(row.id)}
          >
            <Star
              className={cn(
                "h-4 w-4 transition-colors duration-150",
                row.starred
                  ? "text-[#FFB020]"
                  : "text-[#A5AFBE] group-hover:text-[#7E8798]",
              )}
              fill="none"
              strokeWidth={2}
            />
          </button>
          <GridIcon type={row.iconType} />
          <span className="min-w-0 flex-1 truncate text-sm font-normal leading-5 text-[#253041]">
            {row.name}
          </span>
        </div>
      </td>
      <td className="hidden whitespace-nowrap pr-4 md:table-cell">
        <div className="flex items-center gap-2.5">
          <UserAvatar name={row.editedBy} src={row.avatarUrl} size="sm" />
          <span className="text-sm font-normal leading-5 text-[#253041]">{row.editedBy}</span>
        </div>
      </td>
      <td className="hidden whitespace-nowrap pr-4 text-sm font-normal leading-5 text-[#253041] md:table-cell">
        {row.lastEdited}
      </td>
      <td className="pr-4 text-right md:pr-5">
        <button
          type="button"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#253041] transition-colors hover:bg-[#EEF1F5]"
          aria-label="Row actions"
        >
          <MoreHorizontal className="h-4 w-4" strokeWidth={2.4} />
        </button>
      </td>
    </tr>
  );
}
