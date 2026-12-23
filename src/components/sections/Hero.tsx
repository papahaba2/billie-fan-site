"use client";

import { motion } from "framer-motion";
import { NeonButton } from "@/components/ui/NeonButton";
import { STATS } from "@/data/home";
import { useUiStore } from "@/store/use-ui-store";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

/**
 * Hero секция — кинематографичный экран на весь вьюпорт:
 * CSS-фон (сетка + неоновые свечения), stagger-появление, CTA, статистика.
 */
export function Hero() {
  const locale = useUiStore((s) => s.locale);

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-end overflow-hidden">
      {/* --- Фон: градиенты + техническая сетка (стиль EX8/CYBR) --- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Основной радиальный акцент снизу */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(0,255,136,0.16),transparent_65%)]" />
        {/* Верхнее приглушённое свечение */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_0%,rgba(0,255,136,0.08),transparent_60%)]" />
        {/* Сетка */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,255,136,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
          }}
        />
        {/* Затемнение к краям */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent_30%,transparent_70%,#000)]" />
      </div>

      {/* --- Контент --- */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto w-full max-w-7xl px-4 pt-24 pb-16 sm:px-6"
      >
        <motion.p
          variants={item}
          className="font-mono text-xs tracking-widest text-neon uppercase"
        >
          / {locale === "ru" ? "Неофициальный фан-сайт" : "Unofficial fan site"}
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-4 font-display text-6xl leading-[0.95] font-extrabold tracking-tight text-glow sm:text-8xl lg:text-9xl"
        >
          BILLIE
          <br />
          <span className="text-neon">EILISH</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted-strong sm:text-lg"
        >
          {locale === "ru"
            ? "Биография, дискография, галерея и живое общение фанатов — всё в одном месте, в стиле артиста."
            : "Biography, discography, gallery and live fan community — all in one place, in the artist's style."}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
          <NeonButton href="/discography" size="lg">
            {locale === "ru" ? "Слушать" : "Listen"} ↗
          </NeonButton>
          <NeonButton href="/videos" variant="outline" size="lg">
            {locale === "ru" ? "Смотреть видео" : "Watch videos"} ▶
          </NeonButton>
        </motion.div>

        {/* --- Статистика (полоса в стиле GameZone) --- */}
        <motion.dl
          variants={item}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.value + stat.label.en}>
              <dt className="sr-only">{stat.label[locale]}</dt>
              <dd>
                <p className="font-display text-3xl font-extrabold text-neon sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-widest text-muted uppercase">
                  {stat.label[locale]}
                </p>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
