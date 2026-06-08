"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    tag: "Latest from Bitscale",
    title: "How to Integrate 2 Way HubSpot",
    description:
      "Before you start, make sure you have a HubSpot account and an API key ready for integration.",
    posted: "Posted today",
  },
  {
    tag: "Product update",
    title: "Introducing BitAgent for GTM",
    description:
      "Automate signal detection, enrichment, and outreach in one AI-native workflow.",
    posted: "Posted 2 days ago",
  },
  {
    tag: "Playbook",
    title: "Build your first enrichment grid",
    description:
      "Step-by-step walkthrough for importing leads and running live enrichment.",
    posted: "Posted last week",
  },
] as const;

export function VideoCard() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = SLIDES[activeSlide];

  return (
    <article className="relative flex h-[166px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--accent-light)]">
      <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setActiveSlide(index)}
            className={cn(
              "rounded-full transition-all duration-200",
              index === activeSlide
                ? "h-1.5 w-3 bg-[var(--accent)]"
                : "h-1.5 w-1.5 bg-[var(--accent)]/30 hover:bg-[var(--accent)]/50",
            )}
          />
        ))}
      </div>

      <div className="relative w-[45%] shrink-0 bg-zinc-100/50">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/80 via-zinc-100 to-zinc-200" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow-md transition-opacity hover:opacity-90">
            <Play className="ml-0.5 h-3.5 w-3.5 fill-zinc-800 text-zinc-800" />
          </div>
        </div>
      </div>

      <div
        key={activeSlide}
        className="flex min-w-0 flex-1 flex-col justify-between p-4 transition-opacity duration-200"
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-[var(--accent)]">
            {slide.tag}
          </p>
          <h3 className="mt-1 text-sm font-semibold leading-snug text-zinc-900">
            {slide.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">
            {slide.description}
          </p>
        </div>
        <p className="text-[11px] text-zinc-400">{slide.posted}</p>
      </div>
    </article>
  );
}
