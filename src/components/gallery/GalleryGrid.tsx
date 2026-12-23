"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  PHOTOS,
  PHOTO_CATEGORIES,
  type PhotoCategory,
} from "@/data/gallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/use-ui-store";

/**
 * Masonry-сетка через CSS columns + фильтры + lazy loading (next/image).
 */
export function GalleryGrid() {
  const locale = useUiStore((s) => s.locale);
  const [category, setCategory] = useState<PhotoCategory>("all");
  const [index, setIndex] = useState<number | null>(null);

  const photos = useMemo(
    () =>
      category === "all"
        ? PHOTOS
        : PHOTOS.filter((p) => p.category === category),
    [category],
  );

  const open = index !== null ? (photos[index] ?? null) : null;
  const close = () => setIndex(null);
  const prev = () => setIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  const next = () => setIndex((i) => (i === null ? null : (i + 1) % photos.length));

  return (
    <div>
      {/* Категории */}
      <div role="group" aria-label="Категории фото" className="mb-8 flex flex-wrap gap-2">
        {PHOTO_CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => {
              setCategory(c.key);
              setIndex(null);
            }}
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

      {/* Masonry: CSS columns — фото разной высоты красиво стыкуются */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {photos.map((photo, i) => (
          <motion.button
            key={photo.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.07 }}
            onClick={() => setIndex(i)}
            className="focus-visible-neon group relative block w-full overflow-hidden rounded-card border border-white/10 text-left break-inside-avoid"
            aria-haspopup="dialog"
            aria-label={photo.alt[locale]}
          >
            <Image
              src={photo.src}
              alt={photo.alt[locale]}
              width={800}
              height={1000}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
              className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
              style={{ aspectRatio: photo.ratio, objectFit: "cover" }}
            />
            {/* Оверлей при hover */}
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="w-full p-4 font-mono text-xs tracking-widest text-neon uppercase">
                {photo.alt[locale]} ↗
              </span>
            </div>
            {/* Неон-рамка */}
            <div className="pointer-events-none absolute inset-0 rounded-card opacity-0 transition-opacity duration-300 group-hover:opacity-100 [box-shadow:inset_0_0_0_1px_rgba(0,255,136,0.5)]" />
          </motion.button>
        ))}
      </div>

      <Lightbox photo={open} onClose={close} onPrev={prev} onNext={next} />
    </div>
  );
}
