"use client";

import { useCallback, useEffect, useMemo, useState, type RefObject } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Eye,
  Import,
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

const EMPTY_TABLE_COLUMNS = [
  "Name",
  "Title",
  "Headline",
  "LinkedIn URL",
  "Company",
  "Company URL",
  "Company Headcount",
] as const;

const EMPTY_TABLE_COLUMN_WIDTHS: Record<(typeof EMPTY_TABLE_COLUMNS)[number], string> = {
  Name: "126px",
  Title: "120px",
  Headline: "150px",
  "LinkedIn URL": "150px",
  Company: "132px",
  "Company URL": "150px",
  "Company Headcount": "178px",
};

interface FindPeopleModalProps {
  open: boolean;
  onClose: () => void;
  filters: FilterField[];
  returnFocusRef?: RefObject<HTMLButtonElement | null>;
}

export function FindPeopleModal({
  open,
  onClose,
  filters,
  returnFocusRef,
}: FindPeopleModalProps) {
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [expandedFilters, setExpandedFilters] = useState<Set<string>>(
    () => new Set(filters.map((f) => f.id)),
  );
  const [toast, setToast] = useState({ visible: false, message: "" });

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
    window.setTimeout(() => returnFocusRef?.current?.focus(), 0);
  }, [onClose, reset, returnFocusRef]);

  const showToast = useCallback((message: string) => {
    setToast({ visible: true, message });
    window.setTimeout(() => setToast({ visible: false, message: "" }), 3200);
  }, []);

  const handlePreview = useCallback(() => {
    reset();
    start();
  }, [reset, start]);

  useEffect(() => {
    if (!open) {
      reset();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
        return;
      }

      if (
        (event.metaKey || event.ctrlKey) &&
        event.key === "Enter" &&
        status !== "running"
      ) {
        event.preventDefault();
        handlePreview();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleClose, reset, status, handlePreview]);

  const handleSaveSearch = () => {
    showToast("Search saved — available in Saved Search");
  };

  const handleImportToGrid = () => {
    showToast(`${totalCount} people imported to grid`);
  };

  const removeFilter = (id: string) => {
    setFilterValues((prev) => ({ ...prev, [id]: "" }));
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
  const isComplete = status === "complete";
  const hasResults = visibleResults.length > 0;
  const showEmptyState = status === "idle" && !hasResults;

  const activeFilters = useMemo(
    () =>
      filters.filter((field) => (filterValues[field.id] ?? "").trim().length > 0),
    [filters, filterValues],
  );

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
              className="absolute inset-0 cursor-pointer bg-black/35"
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
              className="relative flex h-[100dvh] w-full max-w-[1005px] flex-col overflow-hidden rounded-t-[8px] border border-[#DDE1E7] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.2)] sm:h-[min(704px,calc(100dvh-32px))] sm:w-[min(calc(100vw-64px),1005px)] sm:rounded-[8px]"
            >
              <button
                type="button"
                onClick={handleClose}
                className="absolute right-[10px] top-[10px] z-10 rounded-md p-1 text-[#8F96A3] transition-colors hover:bg-[#F2F4F7] hover:text-[#4B5563]"
                aria-label="Close modal"
              >
                <X className="h-4.5 w-4.5" strokeWidth={1.8} />
              </button>

              <header className="grid shrink-0 border-b border-[#E5E7EB] bg-white lg:h-[88px] lg:grid-cols-[363px_minmax(0,1fr)]">
                <div className="flex items-start justify-between gap-4 px-4 pb-3 pt-5 sm:px-[31px] lg:pb-0 lg:pt-[32px]">
                  <h2
                    id="find-people-title"
                    className="text-[17px] font-semibold leading-6 text-[#111827]"
                  >
                    Find People
                  </h2>
                  <button
                    type="button"
                    className="inline-flex h-7 items-center gap-1 rounded-[4px] bg-[#F3F4F6] px-2.5 text-[12px] font-medium text-[#3B4251] transition-colors hover:bg-[#F8FAFC]"
                  >
                    <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.8} />
                    Saved Search
                  </button>
                </div>

                <div className="flex flex-col justify-between gap-3 px-4 pb-3 pt-0 sm:px-[30px] lg:pb-[14px] lg:pt-[12px]">
                  <div className="mr-8 flex justify-start sm:mr-2 sm:justify-end">
                    <div className="inline-flex h-[24px] items-center gap-1.5 rounded-full bg-[#FFF1E7] px-2.5 text-[12px] font-medium text-[#FF6B00]">
                      <Search className="h-3.5 w-3.5" strokeWidth={1.9} />
                      <span className="tabular-nums">8000/50000</span>
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                    <p
                      className={cn(
                        "min-w-[180px] flex-1 truncate text-[12px] leading-5 transition-colors",
                        isRunning ? "text-[var(--accent)]" : "text-[#4B5563]",
                      )}
                    >
                      {resultLabel}
                    </p>
                    {isComplete && (
                      <motion.button
                        key="import-to-grid"
                        type="button"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                          boxShadow: [
                            "0 0 0 0 rgba(26, 86, 219, 0.4)",
                            "0 0 0 6px rgba(26, 86, 219, 0)",
                          ],
                        }}
                        transition={{
                          opacity: { duration: 0.2 },
                          scale: { duration: 0.2 },
                          boxShadow: { duration: 0.8, repeat: 2 },
                        }}
                        onClick={handleImportToGrid}
                        className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[4px] bg-[#1F2937] px-2.5 text-[12px] font-medium text-white transition-colors hover:bg-[#111827]"
                      >
                        <Import className="h-3.5 w-3.5" strokeWidth={1.75} />
                        Import to Grid
                      </motion.button>
                    )}
                    <div className="hidden min-w-0 shrink-0 items-center gap-1.5 text-[11px] font-medium text-[#DF8A16] sm:flex">
                      <Lock className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span className="truncate">
                        Unlock 100,000 leads with Enterprise Plan*
                      </span>
                    </div>
                  </div>
                </div>
              </header>

              <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
                <aside className="flex max-h-[46dvh] w-full shrink-0 flex-col border-b border-[#E5E7EB] lg:max-h-none lg:w-[363px] lg:border-b-0 lg:border-r">
                  <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-[30px] sm:py-[18px]">
                    {keywordField && (
                      <div className="border-b border-[#EEF0F3] pb-[16px]">
                        <div className="mb-2 flex items-center gap-2">
                          {(() => {
                            const Icon = getNavIcon(keywordField.icon);
                            return (
                              <Icon
                                className="h-4 w-4 text-[#111827]"
                                strokeWidth={1.75}
                              />
                            );
                          })()}
                          <span className="text-[14px] font-semibold leading-5 text-[#111827]">
                            {keywordField.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Search
                            className="h-4 w-4 shrink-0 text-[#8F96A3]"
                            strokeWidth={1.75}
                          />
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
                            className="block w-full border-0 bg-transparent p-0 text-[12px] leading-5 text-[#111827] outline-none placeholder:text-[#8F96A3] focus:ring-0"
                          />
                        </div>
                      </div>
                    )}

                    {accordionFields.map((field) => {
                      const Icon = getNavIcon(field.icon);
                      const isExpanded = expandedFilters.has(field.id);
                      return (
                        <div
                          key={field.id}
                          className="border-b border-[#EEF0F3] py-[14px] last:border-0"
                        >
                          <button
                            type="button"
                            onClick={() => toggleFilter(field.id)}
                            className="flex w-full items-center gap-2 text-left"
                          >
                            <Icon
                              className="h-4 w-4 shrink-0 text-[#111827]"
                              strokeWidth={1.75}
                            />
                            <span className="flex-1 text-[14px] font-semibold leading-5 text-[#111827]">
                              {field.label}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 shrink-0 text-[#111827] transition-transform duration-200",
                                !isExpanded && "-rotate-90",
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
                              className="mt-1 block w-full border-0 bg-transparent p-0 text-[12px] leading-5 text-[#111827] outline-none placeholder:text-[#8F96A3] focus:ring-0"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex min-h-[60px] shrink-0 gap-3 border-t border-[#E5E7EB] bg-white px-4 py-[13px] sm:px-[24px]">
                    <button
                      type="button"
                      onClick={handleSaveSearch}
                      disabled={isRunning}
                      className="inline-flex h-[34px] min-w-0 flex-1 items-center justify-center gap-2 rounded-[4px] border border-[#DFE3EA] bg-[#E5E7EB] px-2 text-[13px] font-medium text-[#374151] transition-colors hover:bg-[#F8FAFC] disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" strokeWidth={1.75} />
                      Save Search
                    </button>
                    <button
                      type="button"
                      onClick={handlePreview}
                      disabled={isRunning}
                      title="Preview Result (⌘+Enter)"
                      className="inline-flex h-[34px] min-w-0 flex-[1.5] items-center justify-center gap-2 rounded-[4px] bg-[#1F2937] px-2 text-[13px] font-medium text-white transition-colors hover:bg-[#111827] disabled:opacity-80"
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

                <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
                  <div className="border-b border-[#E5E7EB] bg-white px-5 py-3 sm:hidden">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-orange-500">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Search className="h-3.5 w-3.5" strokeWidth={2} />
                        <span className="tabular-nums">8000/50000</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Lock className="h-4 w-4" strokeWidth={1.75} />
                        <span>Unlock 100,000 leads with Enterprise Plan*</span>
                      </div>
                    </div>
                  </div>

                  {activeFilters.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 border-b border-[#E5E7EB] px-5 py-2.5">
                      <span className="text-[11px] font-medium text-[#697386]">
                        Active filters
                      </span>
                      {activeFilters.map((field) => (
                        <span
                          key={field.id}
                          className="inline-flex h-6 max-w-[200px] items-center gap-1 rounded-full bg-[#EFF6FF] px-2 text-[11px] font-medium text-[#1A56DB]"
                        >
                          <span className="truncate">
                            {field.label}: {filterValues[field.id]}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFilter(field.id)}
                            className="shrink-0 rounded-full p-0.5 text-[#1A56DB]/70 transition-colors hover:bg-[#DBEAFE] hover:text-[#1A56DB]"
                            aria-label={`Remove ${field.label} filter`}
                          >
                            <X className="h-3 w-3" strokeWidth={2} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <AgentPipeline
                    status={status}
                    activeStepIndex={activeStepIndex}
                  />

                  {showEmptyState ? (
                    <div className="mx-4 mb-4 flex min-h-[280px] flex-1 flex-col overflow-hidden rounded-[6px] border border-[#E8EBF0] bg-white lg:mx-0 lg:mb-0 lg:mr-[30px] lg:h-[520px] lg:max-h-full lg:rounded-l-none lg:border-l-0">
                      <div className="shrink-0 overflow-x-auto overflow-y-hidden border-b border-[#EEF0F3] bg-[#FAFBFC]">
                        <table className="w-max min-w-full">
                          <thead>
                            <tr>
                              {EMPTY_TABLE_COLUMNS.map((col) => (
                                <th
                                  key={col}
                                  className="h-[48px] whitespace-nowrap px-4 text-left text-[11px] font-semibold uppercase leading-4 text-[#697386]"
                                  style={{ minWidth: EMPTY_TABLE_COLUMN_WIDTHS[col] }}
                                >
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                        </table>
                      </div>
                      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center lg:px-8 lg:pb-[112px] lg:pt-10">
                        <Image
                          src="/images/empty-illustration.png"
                          alt=""
                          width={188}
                          height={126}
                          className="h-[126px] w-[188px] object-contain"
                          aria-hidden="true"
                        />
                        <p className="mt-[22px] max-w-[430px] text-[12px] font-normal leading-5 text-[#98A2B3]">
                          Start your Company search, preview, and import companies
                          for enrichment by applying any filter in the left panel. 
                          <br/>OR
                          <br/>
                          Import companies from saved Search.
                        </p>
                      </div>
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
        message={toast.message}
        visible={toast.visible}
        onDismiss={() => setToast({ visible: false, message: "" })}
      />
    </>
  );
}
