import type { OnboardingTask } from "../../types";
import { OnboardingCard } from "./OnboardingCard";
import { VideoCard } from "./VideoCard";

interface WidgetCardsProps {
  tasks: OnboardingTask[];
  onTasksChange?: (tasks: OnboardingTask[]) => void;
}

export function WidgetCards({ tasks, onTasksChange }: WidgetCardsProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
      <VideoCard />
      <OnboardingCard tasks={tasks} onTasksChange={onTasksChange} />
    </div>
  );
}
