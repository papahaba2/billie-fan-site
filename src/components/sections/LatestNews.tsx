"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { NEWS } from "@/data/home";
import { useUiStore } from "@/store/use-ui-store";

/** Секция «Последние новости» — 3 glass-карточки (моковые данные) */
export function LatestNews() {
  const locale = useUiStore((s) => s.locale);

  return (
    <AnimatedSection className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        label="/ Latest news"
        title={locale === "ru" ? "Последние новости" : "Latest news"}
        href="/forum"
        linkText={locale === "ru" ? "Обсудить на форуме" : "Discuss on forum"}
      />

      <div className="grid gap-6 md:grid-cols-3">
        {NEWS.map((news, i) => (
          <GlassCard
            key={news.id}
            hover
            className="flex flex-col p-6"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-pill border border-neon/40 px-3 py-1 font-mono text-[10px] tracking-widest text-neon uppercase">
                {news.tag[locale]}
              </span>
              <time className="font-mono text-[11px] text-muted">
                {news.date[locale]}
              </time>
            </div>

            <h3 className="mt-5 font-display text-lg leading-snug font-bold transition-colors group-hover:text-neon">
              {news.title[locale]}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-strong">
              {news.excerpt[locale]}
            </p>

            <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-neon uppercase">
              {locale === "ru" ? "Читать" : "Read"} →
            </span>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
}
