import { Coins } from "lucide-react";
import { UserAvatar } from "@/components/ui/user-avatar";

interface HeaderProps {
  onMenuClick?: () => void;
}

const CREDITS_USED = 450_000;
const CREDITS_TOTAL = 5_500_000;

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="flex h-[var(--header-height)] shrink-0 items-center border-b border-[var(--border)] bg-white px-4 md:px-5">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 lg:hidden"
        aria-label="Open sidebar"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M3 5H17M3 10H17M3 15H17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="ml-auto flex shrink-0 items-center gap-2.5">
        <div className="relative flex h-[25px] min-w-[152px] items-center gap-1.5 rounded-full border border-[var(--success-border)] bg-[var(--success-light)] px-2.5">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-[var(--success-border)]/60"
            style={{ width: `${(CREDITS_USED / CREDITS_TOTAL) * 100}%` }}
            aria-hidden="true"
          />
          <Coins className="relative z-10 h-3.5 w-3.5 shrink-0 text-[var(--success)]" strokeWidth={2} />
          <span className="relative z-10 whitespace-nowrap text-[11px] font-medium tabular-nums text-zinc-700 sm:text-xs">
            {CREDITS_USED}/{CREDITS_TOTAL}
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-[var(--success-border)] bg-[var(--success-light)] px-2.5 py-1 text-xs font-medium text-[var(--success-text)]">
          Booster Plan
        </span>
        <UserAvatar
          name="Tim"
          size="md"
          colorClassName="bg-gradient-to-br from-sky-300 to-blue-500"
          className="ring-2 ring-white"
        />
      </div>
    </header>
  );
}
