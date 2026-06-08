import { cn } from "@/lib/utils";

interface BitscaleLogoProps {
  size?: "sm" | "md";
  className?: string;
}

const textSizeClasses = {
  sm: "text-[15px]",
  md: "text-[18px]",
} as const;

export function BitscaleLogo({ size = "md", className }: BitscaleLogoProps) {
  return (
    <span
      className={cn(
        "font-bold leading-none tracking-[-0.03em] text-zinc-900",
        textSizeClasses[size],
        className,
      )}
    >
      <span className="relative inline-block">
        <span className="relative z-10">B</span>
        <span
          className="absolute left-0 top-[54%] z-20 h-[2px] w-full -translate-y-1/2 bg-zinc-900"
          aria-hidden="true"
        />
      </span>
      itscale
    </span>
  );
}
