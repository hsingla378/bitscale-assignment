import { cn } from "@/lib/utils";

interface BitscaleLogoProps {
  size?: "sm" | "md";
  className?: string;
}

const sizeClasses = {
  sm: "h-[13px]",
  md: "h-[22px]",
} as const;

export function BitscaleLogo({ size = "md", className }: BitscaleLogoProps) {
  return (
    <img
      src="/bitscale-logo.svg"
      alt="Bitscale Logo"
      className={cn("w-auto", sizeClasses[size], className)}
    />
  );
}
