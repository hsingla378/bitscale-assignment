"use client";

import { useMemo, useOptimistic, useState, useTransition } from "react";
import { ArrowUp, List, Search } from "lucide-react";
import type { GridRow } from "../../types";
import { cn } from "@/lib/utils";
import { GridTableRow } from "./GridTableRow";

type GridTab = "all" | "starred";

function getAncestorRows(row: GridRow, rows: GridRow[]): GridRow[] {
  if (!row.indentLevel || row.indentLevel === 0) {
    return [];
  }

  const ancestors: GridRow[] = [];
  const rowIndex = rows.findIndex((item) => item.id === row.id);
  let nextAncestorIndent = row.indentLevel;

  for (let index = rowIndex - 1; index >= 0; index -= 1) {
    const candidate = rows[index];
    const candidateIndent = candidate.indentLevel ?? 0;

    if (candidateIndent < nextAncestorIndent) {
      ancestors.unshift(candidate);
      nextAncestorIndent = candidateIndent;
    }
  }

  return ancestors;
}

function isChildRowVisible(row: GridRow, rows: GridRow[]): boolean {
  return getAncestorRows(row, rows).every((ancestor) =>
    ancestor.iconType === "workbook" ? ancestor.isExpanded ?? false : true,
  );
}

function isIncludedInStarredTab(row: GridRow, rows: GridRow[]): boolean {
  if (row.starred) {
    return true;
  }

  return getAncestorRows(row, rows).some((ancestor) => ancestor.starred);
}

interface MainGridProps {
  rows: GridRow[];
  onRowsChange?: (rows: GridRow[]) => void;
}

export function MainGrid({ rows: initialRows, onRowsChange }: MainGridProps) {
  const [rows, setRows] = useState(initialRows);
  const [activeTab, setActiveTab] = useState<GridTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [optimisticRows, applyOptimisticRows] = useOptimistic(
    rows,
    (_current, next: GridRow[]) => next,
  );
  const [, startTransition] = useTransition();

  const filteredRows = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return optimisticRows.filter((row) => {
      const matchesTab =
        activeTab === "all" ? true : isIncludedInStarredTab(row, optimisticRows);
      const matchesSearch =
        query.length === 0 || row.name.toLowerCase().includes(query);
      const parentVisible = isChildRowVisible(row, optimisticRows);
      return matchesTab && matchesSearch && parentVisible;
    });
  }, [optimisticRows, activeTab, searchQuery]);

  const handleToggleStar = (id: string) => {
    const nextRows = rows.map((row) =>
      row.id === id ? { ...row, starred: !row.starred } : row,
    );

    startTransition(() => {
      applyOptimisticRows(nextRows);
      setRows(nextRows);
      onRowsChange?.(nextRows);
    });
  };

  const handleToggleExpand = (id: string) => {
    const nextRows = rows.map((row) =>
      row.id === id && row.iconType === "workbook"
        ? { ...row, isExpanded: !row.isExpanded }
        : row,
    );

    startTransition(() => {
      applyOptimisticRows(nextRows);
      setRows(nextRows);
      onRowsChange?.(nextRows);
    });
  };

  return (
    <section className="min-w-0 pt-1">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-fit items-center border-b border-[#DFE3EA]">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={cn(
              "-mb-px min-w-[108px] border-b-2 px-0 pb-3 pt-0 text-center text-sm font-medium leading-5 transition-colors",
              activeTab === "all"
                ? "border-[#246BFE] text-[#1A56DB]"
                : "border-transparent text-[#707786] hover:text-[#253041]",
            )}
          >
            My Grids
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("starred")}
            className={cn(
              "-mb-px min-w-[108px] border-b-2 px-0 pb-3 pt-0 text-center text-sm font-medium leading-5 transition-colors",
              activeTab === "starred"
                ? "border-[#246BFE] text-[#1A56DB]"
                : "border-transparent text-[#707786] hover:text-[#253041]",
            )}
          >
            Starred
          </button>
        </div>

        <div className="flex w-full min-w-0 items-center gap-3 lg:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-[360px] sm:flex-none">
            <Search
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              strokeWidth={2}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search grids and workbooks..."
              className="h-10 w-full rounded-sm border-0 bg-[#F4F5F7] pl-10 pr-3.5 text-sm font-normal text-[#253041] outline-none placeholder:text-[#7E8798] focus:ring-2 focus:ring-[#246BFE]/20"
            />
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F5F7] text-[#253041] transition-colors hover:bg-[#EBEEF3]"
            aria-label="Toggle list view"
          >
            <List className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] table-fixed md:min-w-[900px]">
          <colgroup>
            <col className="w-[78%] md:w-[61%]" />
            <col className="hidden md:table-column md:w-[18%]" />
            <col className="hidden md:table-column md:w-[13%]" />
            <col className="w-[22%] md:w-[8%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-t border-[#E7EAF0]">
              <th className="h-11 pl-4 pr-4 text-left md:pl-12">
                <div className="flex items-center gap-2 text-sm font-semibold leading-5 text-[#253041]">
                  Name
                  <ArrowUp className="h-4 w-4 text-[#253041]" strokeWidth={2.2} />
                </div>
              </th>
              <th className="hidden h-11 pr-4 text-left text-sm font-semibold leading-5 text-[#253041] md:table-cell">
                Edited by
              </th>
              <th className="hidden h-11 pr-4 text-left text-sm font-semibold leading-5 text-[#253041] md:table-cell">
                Last edited
              </th>
              <th className="h-11 pr-4 text-right text-sm font-semibold leading-5 text-[#253041] md:pr-5">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length > 0 ? (
              filteredRows.map((row) => (
                <GridTableRow
                  key={row.id}
                  row={row}
                  onToggleStar={handleToggleStar}
                  onToggleExpand={handleToggleExpand}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-10 text-center text-sm text-zinc-500"
                >
                  {activeTab === "starred"
                    ? "No starred grids yet — click the star on any row."
                    : "No grids match your search."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
