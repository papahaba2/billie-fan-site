"use client";

import { motion } from "framer-motion";
import { TIMELINE } from "@/data/bio";
import { useUiStore } from "@/store/use-ui-store";

/**
 * Таймлайн биографии — вертикальная линия с неоновыми точками,
 * каждое событие проявляется при скролле (whileInView).
 */
export function Timeline() {
  const locale = useUiStore((s) => s.locale);

  return (
    <ol className="relative mx-auto max-w-3xl">
      {/* Вертикальная линия */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-[7px] w-px bg-gradient-to-b from-neon/60 via-white/20 to-transparent sm:left-[7px]"
      />

      {TIMELINE.map((event, i) => (
        <motion.li
          key={event.year + event.title.en}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative pb-12 pl-10"
        >
          {/* Точка на линии */}
          <span
            aria-hidden
            className="absolute top-1.5 left-0 block h-4 w-4 rounded-full border-2 border-neon bg-black shadow-glow"
          />

          <div className="flex flex-wrap items-baseline gap-3">
            <time className="font-display text-2xl font-extrabold text-neon text-glow sm:text-3xl">
              {event.year}
            </time>
            <h3 className="font-display text-lg font-bold sm:text-xl">
              {event.title[locale]}
            </h3>
          </div>
          <p className="mt-2 leading-relaxed text-muted-strong">{event.description[locale]}</p>
        </motion.li>
      ))}
    </ol>
  );
}
