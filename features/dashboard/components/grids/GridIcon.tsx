import Image from "next/image";
import { Building2, Compass, Download, Users } from "lucide-react";
import type { GridRow } from "../../types";

const base =
  "flex h-[22px] w-[22px] items-center justify-center rounded-[7px] bg-white shadow-[0_1px_4px_rgba(16,24,40,0.12)] ring-1 ring-black/[0.04]";

const brandIcons: Partial<Record<GridRow["iconType"], string>> = {
  linkedin: "/images/linkedin.jpg",
  maps: "/images/googlemaps.png",
  google: "/images/google.jpg",
  hubspot: "/images/hubspot.png",
};

interface GridIconProps {
  type: GridRow["iconType"];
}

function BrandIcon({ src, alt }: { src: string; alt: string }) {
  const isPng = src.endsWith(".png");

  if (isPng) {
    return (
      <div className={base}>
        <Image
          src={src}
          alt={alt}
          width={22}
          height={22}
          className="h-full w-full object-contain p-0.5"
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={22}
      height={22}
      className="h-[22px] w-[22px] shrink-0 rounded-[7px] object-cover"
    />
  );
}

export function GridIcon({ type }: GridIconProps) {
  const brandSrc = brandIcons[type];
  if (brandSrc) {
    return <BrandIcon src={brandSrc} alt={`${type} icon`} />;
  }

  switch (type) {
    case "building":
      return (
        <div className={base}>
          <Building2 className="h-3 w-3 text-[#3f8f66]" strokeWidth={1.9} />
        </div>
      );
    case "download":
      return (
        <div className={base}>
          <Download className="h-3 w-3 text-[#aa6f59]" strokeWidth={1.9} />
        </div>
      );
    case "users":
      return (
        <div className={base}>
          <Users className="h-3 w-3 text-[#9b62cf]" strokeWidth={1.9} />
        </div>
      );
    case "salesnav":
      return (
        <div className={base}>
          <Compass className="h-3 w-3 text-[#0A8DCD]" strokeWidth={2} />
        </div>
      );
    case "factors":
      return (
        <div className={base}>
          <span className="text-[11px] font-bold leading-none text-[#ff5364]">F</span>
        </div>
      );
    default:
      return (
        <div className="flex -space-x-2">
          <div className={base}>
            <Users className="h-3 w-3 text-[#9b62cf]" strokeWidth={1.9} />
          </div>
          <div className={base}>
            <Compass className="h-3 w-3 text-[#ff6f4f]" strokeWidth={1.9} />
          </div>
          <div className={base}>
            <Building2 className="h-3 w-3 text-[#3f8f66]" strokeWidth={1.9} />
          </div>
        </div>
      );
  }
}
