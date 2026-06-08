import type { OnboardingTask } from "../../types";
import { OnboardingCard } from "./OnboardingCard";
import { VideoCard } from "./VideoCard";

interface WidgetCardsProps {
  tasks: OnboardingTask[];
  onTasksChange?: (tasks: OnboardingTask[]) => void;
}

export function WidgetCards({ tasks, onTasksChange }: WidgetCardsProps) {
  return (
    <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 md:gap-5 xl:grid-cols-2 xl:gap-6">
      <VideoCard />
      <OnboardingCard tasks={tasks} onTasksChange={onTasksChange} />
    </div>
  );
}
