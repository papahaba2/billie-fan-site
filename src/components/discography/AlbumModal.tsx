"use client";

import { motion } from "framer-motion";
import type { Album } from "@/data/discography";
import { fmtTime } from "@/data/discography";
import { usePlayerStore } from "@/store/use-player-store";
import { cn } from "@/lib/utils";

interface AlbumModalProps {
  album: Album;
  onClose: () => void;
}

/** Модальное окно альбома со списком треков и кнопками воспроизведения */
export function AlbumModal({ album, onClose }: AlbumModalProps) {
  const { play, track, isPlaying, album: currentAlbum } = usePlayerStore();

  return (
    <>
      {/* Затемнение */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm"
        aria-hidden
      />

      {/* Диалог */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={album.title}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="fixed inset-x-4 top-1/2 z-[70] mx-auto max-h-[85vh] w-auto max-w-2xl -translate-y-1/2 overflow-y-auto rounded-card border border-white/15 bg-[#0a0a0a]/95 p-6 shadow-2xl sm:inset-x-auto sm:w-full"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-neon uppercase">
              {album.type === "album" ? "Альбом" : "EP"} · {album.year}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
              {album.title}
            </h2>
            <p className="mt-2 text-sm text-muted-strong">{album.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="focus-visible-neon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 font-mono text-muted transition-all hover:border-neon/50 hover:text-neon"
          >
            ✕
          </button>
        </div>

        {/* Трек-лист */}
        <ol className="mt-6 divide-y divide-white/8">
          {album.tracks.map((tr) => {
            const active =
              currentAlbum?.id === album.id && track?.n === tr.n;
            return (
              <li key={tr.n}>
                <button
                  type="button"
                  onClick={() => play(album, tr)}
                  className={cn(
                    "focus-visible-neon group flex w-full items-center gap-4 px-2 py-3 text-left transition-colors",
                    active ? "bg-neon/10" : "hover:bg-white/5",
                  )}
                  aria-label={`${active && isPlaying ? "Пауза" : "Играть"} ${tr.title}`}
                >
                  <span
                    className={cn(
                      "w-6 shrink-0 font-mono text-xs",
                      active ? "text-neon" : "text-muted",
                    )}
                  >
                    {active && isPlaying ? "▶" : tr.n.toString().padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-sm",
                      active ? "font-semibold text-neon" : "text-foreground",
                    )}
                  >
                    {tr.title}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {fmtTime(tr.duration)}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </motion.div>
    </>
  );
}
