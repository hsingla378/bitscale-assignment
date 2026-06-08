import Image from "next/image";
import { Menu } from "lucide-react";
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
    <header className="flex h-[var(--header-height)] shrink-0 items-center gap-2 border-b border-[var(--border)] bg-white px-3 sm:px-4 md:px-5">
      <button
        type="button"
        onClick={onMenuClick}
        className="-ml-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-zinc-500 hover:bg-zinc-100 lg:hidden"
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <div className="ml-auto flex min-w-0 shrink-0 items-center gap-2 sm:gap-4">
        <div className="flex h-[34px] min-w-0 items-center gap-2 rounded-sm bg-[#EDF3EC] px-2 py-1 sm:gap-3">
          <PiCoinsDuotone className="h-4 w-4 shrink-0 text-[#438361]" />
          <span
            className={`${workSansMedium.className} min-w-0 whitespace-nowrap text-xs tabular-nums text-[#438361] sm:text-sm`}
          >
            {CREDITS_USED}/{CREDITS_TOTAL}
          </span>
          <span className="hidden h-[22px] shrink-0 items-center rounded-[8.5px] bg-[#438361] px-3 text-sm font-medium leading-none text-white min-[460px]:flex">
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
