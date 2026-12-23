"use client";

import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import type { Photo } from "@/data/gallery";

interface LightboxProps {
  photo: Photo | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/** Полноэкранный просмотр фото с клавиатурной навигацией (Esc / ← / →) */
export function Lightbox({ photo, onClose, onPrev, onNext }: LightboxProps) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt.ru}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Кнопки */}
          <button
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
            className="focus-visible-neon absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-neon hover:text-neon"
          >
            ✕
          </button>
          <button
            type="button"
            aria-label="Предыдущее фото"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="focus-visible-neon absolute left-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-neon hover:text-neon sm:left-6"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Следующее фото"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="focus-visible-neon absolute right-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-neon hover:text-neon sm:right-6"
          >
            →
          </button>

          {/* Изображение */}
          <motion.figure
            key={photo.id}
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative max-h-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photo.src}
              alt={photo.alt.ru}
              width={800}
              height={1000}
              className="max-h-[80vh] w-auto rounded-card border border-white/15 object-contain"
              priority
            />
            <figcaption className="mt-3 text-center font-mono text-xs tracking-widest text-muted uppercase">
              {photo.alt.ru}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
