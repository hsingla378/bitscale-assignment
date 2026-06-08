"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { enrichmentSteps, previewPeople } from "../data/mock-preview-people";
import type { EnrichmentStatus, PersonLead } from "../types";

const STEP_DURATION_MS = 900;
const ROW_STREAM_DELAY_MS = 380;

interface UseEnrichmentSimulationReturn {
  status: EnrichmentStatus;
  activeStepIndex: number;
  visibleResults: PersonLead[];
  totalCount: number;
  start: () => void;
  reset: () => void;
}

export function useEnrichmentSimulation(): UseEnrichmentSimulationReturn {
  const [status, setStatus] = useState<EnrichmentStatus>("idle");
  const [activeStepIndex, setActiveStepIndex] = useState(-1);
  const [visibleResults, setVisibleResults] = useState<PersonLead[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const reset = useCallback(() => {
    clearTimers();
    setStatus("idle");
    setActiveStepIndex(-1);
    setVisibleResults([]);
  }, [clearTimers]);

  const schedule = useCallback((fn: () => void, delay: number) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
  }, []);

  const start = useCallback(() => {
    clearTimers();
    setStatus("running");
    setActiveStepIndex(0);
    setVisibleResults([]);

    enrichmentSteps.forEach((_, index) => {
      schedule(() => setActiveStepIndex(index), index * STEP_DURATION_MS);
    });

    const pipelineDoneAt =
      enrichmentSteps.length * STEP_DURATION_MS + STEP_DURATION_MS / 2;

    previewPeople.forEach((person, index) => {
      schedule(() => {
        setVisibleResults((prev) => [...prev, person]);
        if (index === previewPeople.length - 1) {
          setStatus("complete");
          setActiveStepIndex(enrichmentSteps.length);
        }
      }, pipelineDoneAt + index * ROW_STREAM_DELAY_MS);
    });
  }, [clearTimers, schedule]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  return {
    status,
    activeStepIndex,
    visibleResults,
    totalCount: previewPeople.length,
    start,
    reset,
  };
}
