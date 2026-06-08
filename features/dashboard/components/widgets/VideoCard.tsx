"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Play } from "lucide-react";
import {
  getYoutubeThumbnail,
  videoSlides,
} from "../../data/video-slides";
import { cn } from "@/lib/utils";

const AUTO_SLIDE_MS = 5000;

export function VideoCard() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slide = videoSlides[activeSlide];

  const goToSlide = useCallback((index: number) => {
    setActiveSlide(index);
  }, []);

  const goToNextSlide = useCallback(() => {
    setActiveSlide((current) => (current + 1) % videoSlides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(goToNextSlide, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [goToNextSlide, isPaused]);

  return (
    <article
      className="flex h-full flex-col overflow-hidden rounded-lg bg-[#E7F3F8]/50 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.04)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium leading-[21px] tracking-[-0.15px] text-[#347FA9]">
          Latest from Bitscale
        </p>
        <div className="flex items-center gap-1.5">
          {videoSlides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goToSlide(index)}
              className={cn(
                "rounded-full transition-all duration-200",
                index === activeSlide
                  ? "h-1.5 w-6 bg-[#347FA9]"
                  : "h-1.5 w-1.5 bg-[#8DBAD0] hover:bg-[#347FA9]/80",
              )}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 flex min-h-[100px] flex-1 flex-col gap-4 min-[520px]:flex-row">
        <a
          href={slide.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch: ${slide.title}`}
          className="group relative aspect-video w-full shrink-0 overflow-hidden rounded-md border border-black/[0.06] bg-[var(--accent-muted)]/25 min-[520px]:aspect-auto min-[520px]:w-[30%]"
        >
          <Image
            src={getYoutubeThumbnail(slide.videoId)}
            alt=""
            fill
            sizes="(max-width: 1024px) 42vw, 210px"
            className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-[#0A0A0A] text-[#0A0A0A]" />
            </div>
          </div>
        </a>

        <div
          key={slide.id}
          className="flex min-w-0 flex-1 flex-col justify-between transition-opacity duration-200"
        >
          <div>
            <a
              href={slide.url}
              target="_blank"
              rel="noopener noreferrer"
              className="line-clamp-2 text-sm font-medium leading-[21px] text-[#0A0A0A] hover:text-[#347FA9]"
            >
              {slide.title}
            </a>
            <p className="mt-0.5 line-clamp-2 text-xs leading-[18px] text-[#6B7280]">
              {slide.description}
            </p>
          </div>
          <p className="text-[11px] leading-4 text-[#9CA3AF]">{slide.posted}</p>
        </div>
      </div>
    </article>
  );
}
