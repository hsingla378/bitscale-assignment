"use client";

import { useState } from "react";
import { Header, Sidebar } from "@/components/layout";
import { ActionPanel, FindPeopleModal } from "./components/action-panel";
import { MainGrid } from "./components/grids";
import { WidgetCards } from "./components/widgets";
import type { OnboardingTask } from "./types";
import {
  filterFields,
  gridRows,
  navGroups,
  onboardingTasks as initialOnboardingTasks,
  workspaceName,
} from "./data/mock-data";

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [findPeopleOpen, setFindPeopleOpen] = useState(false);
  const [tasks, setTasks] = useState<OnboardingTask[]>(initialOnboardingTasks);

  return (
    <div className="min-h-dvh bg-[var(--background)]">
      <Sidebar
        groups={navGroups}
        workspaceName={workspaceName}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-h-dvh min-w-0 flex-col bg-[var(--background)] lg:pl-[var(--sidebar-width)]">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4 md:p-[21px]">
          <div className="flex w-full flex-col gap-6">
            <ActionPanel onFindPeopleClick={() => setFindPeopleOpen(true)} />
            <WidgetCards tasks={tasks} onTasksChange={setTasks} />
            <MainGrid rows={gridRows} />
          </div>
        </main>
      </div>

      <FindPeopleModal
        open={findPeopleOpen}
        onClose={() => setFindPeopleOpen(false)}
        filters={filterFields}
      />
    </div>
  );
}
