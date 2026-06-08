import Image from "next/image";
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
    <Image
      src="/bitscale-logo.svg"
      alt="Bitscale Logo"
      width={105}
      height={22}
      className={cn("w-auto", sizeClasses[size], className)}
      style={{ width: "auto" }}
      priority
    />
  );
}
