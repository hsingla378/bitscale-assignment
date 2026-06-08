"use client";

import { useState, useOptimistic, useTransition } from "react";
import { motion } from "framer-motion";
import { Check, FileCheck } from "lucide-react";
import type { OnboardingTask } from "../../types";
import { cn } from "@/lib/utils";

interface OnboardingCardProps {
  tasks: OnboardingTask[];
  progress?: number;
  onTasksChange?: (tasks: OnboardingTask[]) => void;
}

export function OnboardingCard({
  tasks: initialTasks,
  progress = 75,
  onTasksChange,
}: OnboardingCardProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [optimisticTasks, applyOptimisticTasks] = useOptimistic(
    tasks,
    (_current, next: OnboardingTask[]) => next,
  );
  const [, startTransition] = useTransition();

  const completedCount = optimisticTasks.filter((t) => t.completed).length;
  const liveProgress = Math.round(
    (completedCount / optimisticTasks.length) * 100,
  );

  const handleToggleTask = (id: string) => {
    const nextTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );

    startTransition(() => {
      applyOptimisticTasks(nextTasks);
      setTasks(nextTasks);
      onTasksChange?.(nextTasks);
    });
  };

  return (
    <article className="flex min-h-[166px] flex-col rounded-xl border border-[var(--border)] bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-lg bg-[var(--accent-light)]">
          <FileCheck
            className="h-[18px] w-[18px] text-[var(--accent)]"
            strokeWidth={1.75}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-zinc-900">
            Complete product demo
          </h3>
          <p className="mt-0.5 text-xs text-zinc-500">
            92% of users nailed Bitscale after this walkthrough
          </p>
        </div>
        <span className="text-sm font-medium text-zinc-700">
          {liveProgress || progress}%
        </span>
      </div>

      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-zinc-100">
        <motion.div
          className="h-full rounded-full bg-[var(--accent)]"
          initial={false}
          animate={{ width: `${liveProgress || progress}%` }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        />
      </div>

      <div className="mt-3 grid flex-1 grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
        {optimisticTasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => handleToggleTask(task.id)}
            className="flex cursor-pointer items-center gap-2 text-left transition-opacity hover:opacity-80"
          >
            <div
              className={cn(
                "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full transition-colors duration-150",
                task.completed
                  ? "bg-[var(--accent)] text-white"
                  : "border border-zinc-300 bg-white",
              )}
            >
              {task.completed && (
                <Check className="h-2 w-2" strokeWidth={3} />
              )}
            </div>
            <span
              className={cn(
                "truncate text-xs transition-colors duration-150",
                task.completed ? "text-zinc-500 line-through" : "text-zinc-600",
              )}
            >
              {task.label}
            </span>
          </button>
        ))}
      </div>
    </article>
  );
}
