"use client";

import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FEATURED } from "@/data/home";
import { useUiStore } from "@/store/use-ui-store";

/** Секция «Избранное» — альбомы нумерованными карточками (стиль /01 /02) */
export function FeaturedContent() {
  const locale = useUiStore((s) => s.locale);

  return (
    <AnimatedSection className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        label="/ Featured"
        title={locale === "ru" ? "Избранное" : "Featured content"}
        href="/discography"
        linkText={locale === "ru" ? "Вся дискография" : "Full discography"}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED.map((feat) => (
          <Link key={feat.id} href={feat.href} className="focus-visible-neon group">
            <GlassCard hover className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-muted transition-colors group-hover:text-neon">
                  /{feat.index}
                </span>
                <span className="font-mono text-xs text-neon">{feat.year}</span>
              </div>

              {/* Абстрактная «обложка» — неоновая плашка в стиле сайта */}
              <div
                aria-hidden
                className="mt-5 aspect-square rounded-card border border-white/10 bg-[linear-gradient(135deg,rgba(0,255,136,0.18),rgba(0,0,0,0.9)_60%)] transition-all duration-500 group-hover:border-neon/40 group-hover:shadow-glow-soft"
              >
                <div className="flex h-full items-center justify-center">
                  <span className="font-display text-5xl font-extrabold text-white/10 transition-colors duration-500 group-hover:text-neon/30">
                    {feat.index}
                  </span>
                </div>
              </div>

              <p className="mt-4 font-mono text-[10px] tracking-widest text-muted uppercase">
                {feat.type[locale]}
              </p>
              <h3 className="mt-1 font-display text-base leading-snug font-bold transition-colors group-hover:text-neon">
                {feat.title[locale]}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {feat.description[locale]}
              </p>
            </GlassCard>
          </Link>
        ))}
      </div>
    </AnimatedSection>
  );
}
