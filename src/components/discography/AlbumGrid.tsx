"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DISCOGRAPHY, type AlbumType } from "@/data/discography";
import { GlassCard } from "@/components/ui/GlassCard";
import { AlbumModal } from "@/components/discography/AlbumModal";
import { PlayerBar } from "@/components/discography/PlayerBar";
import { cn } from "@/lib/utils";

type Filter = "all" | AlbumType | "2020s" | "2010s";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Все" },
  { key: "album", label: "Альбомы" },
  { key: "ep", label: "EP" },
  { key: "2020s", label: "2020–2029" },
  { key: "2010s", label: "2017–2019" },
];

export function AlbumGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const albums = useMemo(() => {
    return DISCOGRAPHY.filter((a) => {
      if (filter === "all") return true;
      if (filter === "album" || filter === "ep") return a.type === filter;
      if (filter === "2020s") return a.year >= 2020;
      return a.year < 2020;
    }).sort((a, b) => b.year - a.year);
  }, [filter]);

  const openAlbum = DISCOGRAPHY.find((a) => a.id === openId) ?? null;

  return (
    <div>
      {/* Фильтры */}
      <div role="group" aria-label="Фильтр дискографии" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={cn(
              "focus-visible-neon rounded-pill border px-4 py-2 font-mono text-xs tracking-widest uppercase transition-all",
              filter === f.key
                ? "border-neon bg-neon/10 text-neon shadow-glow-soft"
                : "border-white/15 text-muted-strong hover:border-neon/40 hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Сетка альбомов */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {albums.map((album, i) => (
            <motion.button
              key={album.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              onClick={() => setOpenId(album.id)}
              className="focus-visible-neon group text-left"
              aria-haspopup="dialog"
            >
              <GlassCard hover className="h-full p-5">
                {/* Обложка */}
                <div
                  aria-hidden
                  className="relative aspect-square overflow-hidden rounded-card border border-white/10"
                  style={{ background: album.cover }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-4 text-center">
                    <span className="font-mono text-[10px] tracking-widest text-white/60 uppercase">
                      {album.type === "album" ? "LP" : "EP"} · {album.year}
                    </span>
                    <span className="font-display text-lg leading-tight font-extrabold text-white drop-shadow-lg">
                      {album.title}
                    </span>
                  </div>
                  {/* Neon rim при hover */}
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [box-shadow:inset_0_0_40px_rgba(0,255,136,0.25)]" />
                </div>

                <h3 className="mt-4 font-display text-base leading-snug font-bold transition-colors group-hover:text-neon">
                  {album.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {album.tracks.length} {album.tracks.length === 1 ? "трек" : "треков"} ·{" "}
                  {album.year}
                </p>
              </GlassCard>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {albums.length === 0 && (
        <p className="py-16 text-center text-muted">Ничего не найдено</p>
      )}

      {/* Модалка с треками */}
      <AnimatePresence>
        {openAlbum && (
          <AlbumModal album={openAlbum} onClose={() => setOpenId(null)} />
        )}
      </AnimatePresence>

      {/* Плеер снизу */}
      <PlayerBar />
    </div>
  );
}
