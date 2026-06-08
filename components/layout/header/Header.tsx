import Image from "next/image";
import { Work_Sans } from "next/font/google";
import { PiCoinsDuotone } from "react-icons/pi";

const workSansMedium = Work_Sans({
  subsets: ["latin"],
  weight: "500",
});


interface HeaderProps {
  onMenuClick?: () => void;
}

const CREDITS_USED = 450_000;
const CREDITS_TOTAL = 5_500_000;
const PROFILE_IMAGE = "/images/profiles/himanshu.webp";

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

      <div className="ml-auto flex shrink-0 items-center gap-4">
        <div className="flex h-[34px] items-center gap-3 rounded-sm bg-[#EDF3EC] py-1 px-2">
          <PiCoinsDuotone className="h-4 w-4 shrink-0 text-[#438361]" />
          <span
            className={`${workSansMedium.className} whitespace-nowrap text-sm tabular-nums text-[#438361]`}
          >
            {CREDITS_USED}/{CREDITS_TOTAL}
          </span>
          <span className="flex h-[22px] shrink-0 items-center rounded-[8.5px] bg-[#438361] p-3 text-sm font-medium leading-none text-white">
            Booster Plan
          </span>
        </div>
        <div className="relative h-[34px] w-[34px] shrink-0 overflow-hidden rounded-full ring-2 ring-white">
          <Image
            src={PROFILE_IMAGE}
            alt="Profile"
            fill
            className="object-cover"
            sizes="34px"
          />
        </div>
      </div>
    </header>
  );
}
