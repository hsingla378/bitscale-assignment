"use client";

import { useState, useOptimistic, useTransition } from "react";
import { motion } from "framer-motion";
import { Check, FileCheckCorner } from "lucide-react";
import type { OnboardingTask } from "../../types";
import { cn } from "@/lib/utils";

interface OnboardingCardProps {
  tasks: OnboardingTask[];
  onTasksChange?: (tasks: OnboardingTask[]) => void;
}

export function OnboardingCard({
  tasks: initialTasks,
  onTasksChange,
}: OnboardingCardProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [optimisticTasks, applyOptimisticTasks] = useOptimistic(
    tasks,
    (_current, next: OnboardingTask[]) => next,
  );
  const [, startTransition] = useTransition();

  const completedCount = optimisticTasks.filter((t) => t.completed).length;
  const displayProgress =
    optimisticTasks.length === 0
      ? 0
      : Math.round((completedCount / optimisticTasks.length) * 100);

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
    <article className="flex h-full flex-col rounded-lg border border-black/[0.08] bg-[#E7F3F8]/50 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="flex items-start gap-3">
        <div className="flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-full bg-[#4B5563]">
          <FileCheckCorner
            className="h-[18px] w-[18px] text-[#F9FAFB]"
            strokeWidth={1.75}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold leading-[21px] text-[#0A0A0A]">
            Complete product demo
          </h3>
          <p className="mt-0.5 text-xs leading-[18px] text-[#6B7280]">
            92% of users nailed Bitscale after this walkthrough
          </p>
        </div>
        <span className="text-sm font-medium leading-[21px] text-[#0A0A0A]">
          {displayProgress}%
        </span>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
        <motion.div
          className="h-full rounded-full bg-[#347FA9]"
          initial={false}
          animate={{ width: `${displayProgress}%` }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        />
      </div>

      <div className="mt-4 grid flex-1 grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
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
                  ? "bg-[#347FA9] text-white"
                  : "border border-[#D1D5DB] bg-white",
              )}
            >
              {task.completed && (
                <Check className="h-2 w-2" strokeWidth={3} />
              )}
            </div>
            <span className="truncate text-xs leading-[18px] text-[#0A0A0A] transition-colors duration-150">
              {task.label}
            </span>
          </button>
        ))}
      </div>
    </article>
  );
}
