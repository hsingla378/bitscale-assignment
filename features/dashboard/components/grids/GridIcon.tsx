import { Building2, Download, Users } from "lucide-react";
import type { GridRow } from "../../types";
import { cn } from "@/lib/utils";

const base =
  "flex h-[21px] w-[21px] items-center justify-center rounded-md bg-zinc-100";

interface GridIconProps {
  type: GridRow["iconType"];
}

export function GridIcon({ type }: GridIconProps) {
  switch (type) {
    case "building":
      return (
        <div className={base}>
          <Building2 className="h-2.5 w-2.5 text-zinc-600" strokeWidth={2} />
        </div>
      );
    case "download":
      return (
        <div className={base}>
          <Download className="h-2.5 w-2.5 text-zinc-600" strokeWidth={2} />
        </div>
      );
    case "users":
      return (
        <div className={base}>
          <Users className="h-2.5 w-2.5 text-zinc-600" strokeWidth={2} />
        </div>
      );
    case "linkedin":
      return (
        <div className={cn(base, "bg-[#0A66C2]/10")}>
          <span className="text-[8px] font-bold text-[#0A66C2]">in</span>
        </div>
      );
    case "google":
      return (
        <div className={base}>
          <span className="text-[9px] font-bold text-zinc-600">G</span>
        </div>
      );
    case "hubspot":
      return (
        <div className={cn(base, "bg-[#FF7A59]/10")}>
          <span className="text-[8px] font-bold text-[#FF7A59]">H</span>
        </div>
      );
    case "factors":
      return (
        <div className={cn(base, "bg-violet-100")}>
          <span className="text-[8px] font-bold text-violet-600">F</span>
        </div>
      );
    default:
      return (
        <div className="flex -space-x-1">
          <div className={base}>
            <Users className="h-2.5 w-2.5 text-zinc-600" strokeWidth={2} />
          </div>
          <div className={cn(base, "bg-[#FF7A59]/10")}>
            <span className="text-[7px] font-bold text-[#FF7A59]">H</span>
          </div>
        </div>
      );
  }
}
