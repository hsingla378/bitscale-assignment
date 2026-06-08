"use client";

import { motion } from "framer-motion";
import type { EnrichmentStatus, PersonLead } from "../../types";

const TABLE_COLUMNS = [
  "Name",
  "Title",
  "Headline",
  "LinkedIn URL",
  "Company",
  "Company URL",
  "Company HEADCOUNT",
] as const;

const ROW_FADE = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.2, ease: "easeOut" as const },
};

interface PreviewResultsTableProps {
  status: EnrichmentStatus;
  results: PersonLead[];
  skeletonCount?: number;
}

function SkeletonRow({ index }: { index: number }) {
  return (
    <tr className="border-b border-[var(--border)]">
      {TABLE_COLUMNS.map((col) => (
        <td key={col} className="px-4 py-3">
          <div
            className="h-3 animate-pulse rounded bg-zinc-200/80"
            style={{ width: `${55 + ((index + col.length) % 4) * 12}%` }}
          />
        </td>
      ))}
    </tr>
  );
}

function ResultRow({ person }: { person: PersonLead }) {
  const cells = [
    person.name,
    person.title,
    person.headline,
    person.linkedInUrl,
    person.company,
    person.companyUrl,
    person.companyHeadcount,
  ];

  return (
    <motion.tr
      {...ROW_FADE}
      className="border-b border-[var(--border)] bg-white hover:bg-zinc-50/60"
    >
      {cells.map((value, i) => (
        <td
          key={TABLE_COLUMNS[i]}
          className="max-w-[180px] truncate px-4 py-2.5 text-sm text-zinc-700"
        >
          {i >= 3 ? (
            <span className="text-[var(--accent)]">{value}</span>
          ) : (
            value
          )}
        </td>
      ))}
    </motion.tr>
  );
}

export function PreviewResultsTable({
  status,
  results,
  skeletonCount = 3,
}: PreviewResultsTableProps) {
  const showSkeletons = status === "running" && results.length === 0;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex-1 overflow-auto">
        <table className="w-max min-w-full">
          <thead className="sticky top-0 z-10 bg-zinc-50/95 backdrop-blur-sm">
            <tr className="border-b border-[var(--border)]">
              {TABLE_COLUMNS.map((col) => (
                <th
                  key={col}
                  className="whitespace-nowrap px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wide text-zinc-500"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map((person) => (
              <ResultRow key={person.id} person={person} />
            ))}
            {showSkeletons &&
              Array.from({ length: skeletonCount }).map((_, i) => (
                <SkeletonRow key={`sk-${i}`} index={i} />
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
