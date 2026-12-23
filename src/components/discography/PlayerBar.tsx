"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fmtTime } from "@/data/discography";
import { usePlayerStore } from "@/store/use-player-store";

const TICK_MS = 250;

/**
 * Плавающий плеер внизу экрана.
 * Реального аудио нет (нет файлов/лицензий) — прогресс симулируется;
 * при появлении previewUrl в данных достаточно подключить <audio>.
 */
export function PlayerBar() {
  const { album, track, isPlaying, progress, toggle, stop, setProgress } =
    usePlayerStore();
  const rafRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Симуляция прогресса воспроизведения
  useEffect(() => {
    if (!isPlaying || !track) return;
    rafRef.current = setInterval(() => {
      const state = usePlayerStore.getState();
      if (!state.track) return;
      const delta = TICK_MS / 1000 / state.track.duration;
      const next = state.progress + delta;
      if (next >= 1) {
        state.setProgress(1);
        state.toggle(); // конец трека — пауза
      } else {
        state.setProgress(next);
      }
    }, TICK_MS);
    return () => {
      if (rafRef.current) clearInterval(rafRef.current);
    };
  }, [isPlaying, track]);

  if (!track || !album) return null;

  const current = Math.floor(progress * track.duration);

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 80, opacity: 0 }}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-neon/30 bg-black/90 backdrop-blur-xl"
      role="region"
      aria-label="Плеер"
    >
      {/* Прогресс-бар */}
      <div
        className="h-1 w-full cursor-pointer bg-white/10"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setProgress(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
        }}
      >
        <div
          className="h-full bg-neon transition-[width] duration-150"
          style={{ width: `${progress * 100}%`, boxShadow: "0 0 8px rgba(0,255,136,0.8)" }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        {/* Инфо */}
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-bold text-neon">
            {track.title}
          </p>
          <p className="truncate font-mono text-[11px] text-muted">
            {album.title} · {album.year}
          </p>
        </div>

        {/* Тайм */}
        <span className="hidden font-mono text-xs text-muted sm:block">
          {fmtTime(current)} / {fmtTime(track.duration)}
        </span>

        {/* Управление */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={isPlaying ? "Пауза" : "Воспроизвести"}
            className="focus-visible-neon flex h-11 w-11 items-center justify-center rounded-full bg-neon text-lg font-bold text-black transition-all hover:shadow-glow"
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            onClick={stop}
            aria-label="Закрыть плеер"
            className="focus-visible-neon flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-muted transition-all hover:border-neon/50 hover:text-neon"
          >
            ✕
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/** Обёртка для AnimatePresence на уровне страницы */
export function PlayerBarPortal() {
  return (
    <AnimatePresence>
      <PlayerBar />
    </AnimatePresence>
  );
}
