"use client";

import { Check, Loader2, Radio } from "lucide-react";
import { enrichmentSteps } from "../../data/mock-preview-people";
import type { EnrichmentStatus } from "../../types";
import { cn } from "@/lib/utils";

interface AgentPipelineProps {
  status: EnrichmentStatus;
  activeStepIndex: number;
}

export function AgentPipeline({ status, activeStepIndex }: AgentPipelineProps) {
  if (status === "idle") return null;

  return (
    <div className="border-b border-[var(--border)] bg-white">
      <div className="flex items-center gap-3 overflow-x-auto px-4 py-3 sm:px-5">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
          BitAgent
        </span>
        <div className="flex min-w-max items-center gap-2">
          {enrichmentSteps.map((step, index) => {
            const isComplete =
              status === "complete" || activeStepIndex > index;
            const isActive =
              status === "running" && activeStepIndex === index;

            return (
              <div
                key={step.id}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-200",
                  isComplete
                    ? "border-[var(--accent)]/30 bg-[var(--accent-light)] text-[var(--accent)]"
                    : isActive
                      ? "border-zinc-300 bg-zinc-50 text-zinc-800"
                      : "border-zinc-200 bg-white text-zinc-400",
                )}
              >
                {isComplete ? (
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                ) : isActive ? (
                  <Loader2 className="h-3 w-3 animate-spin" strokeWidth={2} />
                ) : (
                  <Radio className="h-3 w-3" strokeWidth={1.75} />
                )}
                {step.label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
