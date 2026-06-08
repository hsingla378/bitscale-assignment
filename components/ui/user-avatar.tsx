import Image from "next/image";
import { getAvatarColor, getInitials } from "@/lib/avatar";
import { cn } from "@/lib/utils";

interface UserAvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md";
  className?: string;
  colorClassName?: string;
}

const sizeClasses = {
  sm: "h-[21px] w-[21px] text-[8px]",
  md: "h-7 w-7 text-[10px]",
} as const;

export function UserAvatar({
  name,
  src,
  size = "sm",
  className,
  colorClassName,
}: UserAvatarProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={28}
        height={28}
        className={cn("shrink-0 rounded-full object-cover", sizeClasses[size], className)}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
        sizeClasses[size],
        colorClassName ?? getAvatarColor(name),
        className,
      )}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
}
