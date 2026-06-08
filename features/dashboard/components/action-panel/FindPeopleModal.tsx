"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Eye,
  Loader2,
  Lock,
  Save,
  Search,
  X,
} from "lucide-react";
import { Toast } from "@/components/ui/toast";
import { getNavIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { useEnrichmentSimulation } from "../../hooks/use-enrichment-simulation";
import type { FilterField } from "../../types";
import { AgentPipeline } from "./AgentPipeline";
import { PreviewResultsTable } from "./PreviewResultsTable";

interface FindPeopleModalProps {
  open: boolean;
  onClose: () => void;
  filters: FilterField[];
}

export function FindPeopleModal({
  open,
  onClose,
  filters,
}: FindPeopleModalProps) {
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [expandedFilters, setExpandedFilters] = useState<Set<string>>(
    () => new Set(filters.map((f) => f.id)),
  );
  const [saveToastVisible, setSaveToastVisible] = useState(false);

  const {
    status,
    activeStepIndex,
    visibleResults,
    totalCount,
    start,
    reset,
  } = useEnrichmentSimulation();

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [onClose, reset]);

  useEffect(() => {
    if (!open) {
      reset();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleClose, reset]);

  const handlePreview = () => {
    reset();
    start();
  };

  const handleSaveSearch = () => {
    setSaveToastVisible(true);
    window.setTimeout(() => setSaveToastVisible(false), 3200);
  };

  const toggleFilter = (id: string) => {
    setExpandedFilters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const [keywordField, ...accordionFields] = filters;
  const isRunning = status === "running";
  const hasResults = visibleResults.length > 0;
  const showEmptyState = status === "idle" && !hasResults;

  const resultLabel =
    status === "complete"
      ? `Found ${totalCount} people. Ready to import`
      : hasResults
        ? `Streaming ${visibleResults.length} of ${totalCount} people…`
        : isRunning
          ? "BitAgent is enriching your search…"
          : "Found 0 companies. Click preview to view results";

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 cursor-pointer bg-black/40 backdrop-blur-[1px]"
              onClick={handleClose}
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="find-people-title"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="relative flex h-[95vh] w-full max-w-[1100px] flex-col overflow-hidden rounded-t-2xl border border-[var(--border)] bg-white shadow-2xl sm:h-[85vh] sm:rounded-2xl"
            >
              <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
                <div>
                  <h2
                    id="find-people-title"
                    className="text-lg font-semibold text-zinc-900"
                  >
                    Find People
                  </h2>
                  <button
                    type="button"
                    className="mt-1 flex items-center gap-1 rounded-md border border-[var(--border)] px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
                  >
                    Saved Search
                    <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden items-center gap-3 sm:flex">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-orange-500">
                      <Search className="h-3.5 w-3.5" strokeWidth={2} />
                      <span className="tabular-nums">8000/50000</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-orange-500">
                      <Lock className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                      <span className="whitespace-nowrap">
                        Unlock 100,000 leads with Enterprise Plan
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100"
                    aria-label="Close modal"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </header>

              <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
                <aside className="flex w-full shrink-0 flex-col border-b border-[var(--border)] lg:w-[370px] lg:border-b-0 lg:border-r">
                  <div className="flex-1 overflow-y-auto px-4 py-3">
                    {keywordField && (
                      <div className="border-b border-zinc-100 py-3">
                        <div className="mb-2 flex items-center gap-2">
                          {(() => {
                            const Icon = getNavIcon(keywordField.icon);
                            return (
                              <Icon
                                className="h-4 w-4 text-zinc-400"
                                strokeWidth={1.75}
                              />
                            );
                          })()}
                          <span className="text-sm font-medium text-zinc-900">
                            {keywordField.label}
                          </span>
                        </div>
                        <input
                          type="text"
                          value={filterValues[keywordField.id] ?? ""}
                          onChange={(e) =>
                            setFilterValues((prev) => ({
                              ...prev,
                              [keywordField.id]: e.target.value,
                            }))
                          }
                          placeholder={keywordField.placeholder}
                          className="w-full rounded-sm border border-[var(--border)] bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
                        />
                      </div>
                    )}

                    {accordionFields.map((field) => {
                      const Icon = getNavIcon(field.icon);
                      const isExpanded = expandedFilters.has(field.id);
                      return (
                        <div
                          key={field.id}
                          className="border-b border-zinc-100 py-3 last:border-0"
                        >
                          <button
                            type="button"
                            onClick={() => toggleFilter(field.id)}
                            className="flex w-full items-center gap-2 text-left"
                          >
                            <Icon
                              className="h-4 w-4 shrink-0 text-zinc-400"
                              strokeWidth={1.75}
                            />
                            <span className="flex-1 text-sm font-medium text-zinc-900">
                              {field.label}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200",
                                isExpanded && "rotate-180",
                              )}
                              strokeWidth={1.75}
                            />
                          </button>
                          {isExpanded && (
                            <input
                              type="text"
                              value={filterValues[field.id] ?? ""}
                              onChange={(e) =>
                                setFilterValues((prev) => ({
                                  ...prev,
                                  [field.id]: e.target.value,
                                }))
                              }
                              placeholder={field.placeholder}
                              className="mt-2 w-full rounded-sm border border-[var(--border)] bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-3 border-t border-[var(--border)] p-4">
                    <button
                      type="button"
                      onClick={handleSaveSearch}
                      disabled={isRunning}
                      className="inline-flex h-[34px] flex-1 items-center justify-center gap-2 rounded-sm border border-[var(--border)] bg-white text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Save Search
                    </button>
                    <button
                      type="button"
                      onClick={handlePreview}
                      disabled={isRunning}
                      className="inline-flex h-[34px] flex-[1.5] items-center justify-center gap-2 rounded-sm bg-[var(--primary-button)] text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-80"
                    >
                      {isRunning ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                      )}
                      {isRunning ? "Enriching…" : "Preview Result"}
                    </button>
                  </div>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[var(--background)]">
                  <div className="border-b border-[var(--border)] bg-white px-5 py-3 sm:hidden">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-orange-500">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Search className="h-3.5 w-3.5" strokeWidth={2} />
                        <span className="tabular-nums">8000/50000</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Lock className="h-4 w-4" strokeWidth={1.75} />
                        <span>Unlock 100,000 leads with Enterprise Plan</span>
                      </div>
                    </div>
                  </div>

                  <p
                    className={cn(
                      "border-b border-[var(--border)] bg-white px-5 py-3 text-sm transition-colors",
                      isRunning ? "text-[var(--accent)]" : "text-zinc-500",
                    )}
                  >
                    {resultLabel}
                  </p>

                  <AgentPipeline
                    status={status}
                    activeStepIndex={activeStepIndex}
                  />

                  {showEmptyState ? (
                    <div className="flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
                      <div
                        className="mb-6 flex h-44 w-56 items-end justify-center gap-4"
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 80 120" className="h-28 w-20">
                          <circle cx="40" cy="18" r="12" fill="#fdba74" />
                          <rect
                            x="28"
                            y="30"
                            width="24"
                            height="50"
                            rx="8"
                            fill="#2563eb"
                          />
                          <rect
                            x="22"
                            y="78"
                            width="12"
                            height="28"
                            rx="4"
                            fill="#1e40af"
                          />
                          <rect
                            x="46"
                            y="78"
                            width="12"
                            height="28"
                            rx="4"
                            fill="#1e40af"
                          />
                        </svg>
                        <svg viewBox="0 0 100 120" className="h-32 w-28">
                          <rect
                            x="10"
                            y="10"
                            width="80"
                            height="100"
                            rx="8"
                            fill="#e4e4e7"
                          />
                          <rect
                            x="22"
                            y="24"
                            width="56"
                            height="6"
                            rx="3"
                            fill="#d4d4d8"
                          />
                          <rect
                            x="22"
                            y="38"
                            width="40"
                            height="6"
                            rx="3"
                            fill="#d4d4d8"
                          />
                          <rect
                            x="22"
                            y="52"
                            width="48"
                            height="6"
                            rx="3"
                            fill="#d4d4d8"
                          />
                          <circle cx="30" cy="76" r="6" fill="#2563eb" />
                          <circle cx="50" cy="76" r="6" fill="#93c5fd" />
                          <circle cx="70" cy="76" r="6" fill="#e4e4e7" />
                        </svg>
                      </div>
                      <p className="max-w-md text-sm font-medium leading-relaxed text-zinc-700">
                        Start your Company search, preview, and import companies
                        for enrichment by applying any filter in the left panel. OR
                        Import companies from saved Search.
                      </p>
                    </div>
                  ) : (
                    <PreviewResultsTable
                      status={status}
                      results={visibleResults}
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Toast
        message="Search saved — available in Saved Search"
        visible={saveToastVisible}
        onDismiss={() => setSaveToastVisible(false)}
      />
    </>
  );
}
