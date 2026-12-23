"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Parallax-блок: два слоя движутся с разной скоростью при скролле,
   имитируя глубину фотографии (заменится реальными фото на Этапе 6).
 */
export function ParallaxBlock() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yBack = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["10%", "-14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative h-[42vh] overflow-hidden rounded-card border border-white/10 sm:h-[52vh]"
    >
      {/* Дальний слой — неоновое свечение */}
      <motion.div
        style={{ y: yBack, scale }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_30%_70%,rgba(0,255,136,0.35),transparent_60%),radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(0,255,136,0.15),transparent_55%),linear-gradient(160deg,#0a0a0a,#000)]"
      />

      {/* Сетка среднего плана */}
      <motion.div style={{ y: yFront }} className="absolute inset-0 opacity-20">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,255,136,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.4) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </motion.div>

      {/* Крупная подпись */}
      <motion.div
        style={{ y: yFront }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <p className="font-display text-5xl font-extrabold tracking-tight text-white/10 select-none sm:text-7xl">
          BILLIE EILISH
        </p>
      </motion.div>
    </div>
  );
}
