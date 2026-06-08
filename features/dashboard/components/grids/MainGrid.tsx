"use client";

import { useMemo, useOptimistic, useState, useTransition } from "react";
import { ArrowUp, List, Search } from "lucide-react";
import type { GridRow } from "../../types";
import { cn } from "@/lib/utils";
import { GridTableRow } from "./GridTableRow";

type GridTab = "all" | "starred";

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
        activeTab === "all" ? true : row.starred;
      const matchesSearch =
        query.length === 0 || row.name.toLowerCase().includes(query);
      const parentVisible =
        row.indentLevel === undefined ||
        row.indentLevel === 0 ||
        optimisticRows.some(
          (r) => r.iconType === "workbook" && r.isExpanded,
        );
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

  return (
    <section className="rounded-xl border border-[var(--border)] bg-white">
      <div className="flex flex-col gap-3 border-b border-[var(--border)] px-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={cn(
              "border-b-2 py-4 text-sm font-medium transition-colors",
              activeTab === "all"
                ? "border-[var(--accent)] text-[var(--accent)]"
                : "border-transparent text-zinc-500 hover:text-zinc-900",
            )}
          >
            My Grids
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("starred")}
            className={cn(
              "border-b-2 py-4 text-sm font-medium transition-colors",
              activeTab === "starred"
                ? "border-[var(--accent)] text-[var(--accent)]"
                : "border-transparent text-zinc-500 hover:text-zinc-900",
            )}
          >
            Starred
          </button>
        </div>

        <div className="flex items-center gap-2 py-3 sm:py-0">
          <div className="relative flex-1 sm:w-[286px] sm:flex-none">
            <Search
              className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search grids and workbooks..."
              className="h-9 w-full rounded-sm border border-[var(--border)] bg-white pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
            />
          </div>
          <button
            type="button"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--border)] text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-700"
            aria-label="Toggle list view"
          >
            <List className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-[var(--border)] bg-zinc-50/80">
              <th className="py-2 pl-4 pr-4 text-left">
                <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-700">
                  Name
                  <ArrowUp className="h-3 w-3 text-zinc-400" strokeWidth={2} />
                </div>
              </th>
              <th className="hidden py-2 pr-4 text-left text-sm font-medium text-zinc-700 md:table-cell">
                Edited by
              </th>
              <th className="hidden py-2 pr-4 text-left text-sm font-medium text-zinc-700 md:table-cell">
                Last edited
              </th>
              <th className="py-2 pr-4 text-right text-sm font-medium text-zinc-700">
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
