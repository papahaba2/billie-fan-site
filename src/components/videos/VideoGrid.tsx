"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  VIDEOS,
  VIDEO_CATEGORIES,
  thumb,
  type Video,
  type VideoCategory,
} from "@/data/videos";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/use-ui-store";

/** Сетка видео с модальным плеером (YouTube iframe API embed) */
export function VideoGrid() {
  const locale = useUiStore((s) => s.locale);
  const [category, setCategory] = useState<VideoCategory>("all");
  const [active, setActive] = useState<Video | null>(null);

  const videos = useMemo(
    () =>
      category === "all"
        ? VIDEOS
        : VIDEOS.filter((v) => v.category === category),
    [category],
  );

  return (
    <div>
      {/* Категории */}
      <div role="group" aria-label="Категории видео" className="mb-8 flex flex-wrap gap-2">
        {VIDEO_CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCategory(c.key)}
            aria-pressed={category === c.key}
            className={cn(
              "focus-visible-neon rounded-pill border px-4 py-2 font-mono text-xs tracking-widest uppercase transition-all",
              category === c.key
                ? "border-neon bg-neon/10 text-neon shadow-glow-soft"
                : "border-white/15 text-muted-strong hover:border-neon/40 hover:text-foreground",
            )}
          >
            {c.label[locale]}
          </button>
        ))}
      </div>

      {/* Сетка */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, i) => (
          <motion.button
            key={video.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: (i % 3) * 0.06 }}
            onClick={() => setActive(video)}
            className="focus-visible-neon group text-left"
            aria-haspopup="dialog"
            aria-label={`Смотреть ${video.title}`}
          >
            <GlassCard hover className="overflow-hidden p-0">
              {/* Превью YouTube */}
              <div className="relative aspect-video overflow-hidden bg-black">
                <Image
                  src={thumb(video.youtubeId)}
                  alt={video.title}
                  width={480}
                  height={360}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Тёмный оверлей + play */}
                <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/45" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-neon bg-black/60 text-neon text-xl transition-all duration-300 group-hover:shadow-glow group-hover:scale-110">
                    ▶
                  </span>
                </div>
                {/* Длительность */}
                <span className="absolute right-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] text-white">
                  {video.duration}
                </span>
              </div>

              <div className="p-4">
                <p className="font-mono text-[10px] tracking-widest text-neon uppercase">
                  {video.year}
                </p>
                <h3 className="mt-1 font-display text-base font-bold transition-colors group-hover:text-neon">
                  {video.title}
                </h3>
              </div>
            </GlassCard>
          </motion.button>
        ))}
      </div>

      {videos.length === 0 && (
        <p className="py-16 text-center text-muted">
          {locale === "ru"
            ? "В этой категории пока нет видео — контент Этапа 7 наполняется."
            : "No videos in this category yet."}
        </p>
      )}

      {/* Модалка плеера */}
      <AnimatePresence>
        {active && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm"
              aria-hidden
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="fixed inset-x-4 top-1/2 z-[70] mx-auto w-auto max-w-4xl -translate-y-1/2 sm:inset-x-auto sm:w-full"
            >
              <div className="rounded-card border border-white/15 bg-[#0a0a0a] p-4 shadow-2xl">
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-widest text-neon uppercase">
                      {active.year} · YouTube
                    </p>
                    <h2 className="font-display text-lg font-bold sm:text-xl">
                      {active.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Закрыть"
                    className="focus-visible-neon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-muted transition-all hover:border-neon/50 hover:text-neon"
                  >
                    ✕
                  </button>
                </div>

                {/* Плеер YouTube — клик по оверлею не закрывает во время playback */}
                <div className="relative aspect-video w-full overflow-hidden rounded-card bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${active.youtubeId}?autoplay=1&rel=0`}
                    title={active.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
